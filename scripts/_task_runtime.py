from __future__ import annotations

from dataclasses import dataclass
import locale
from pathlib import Path
import os
import re
import shutil
import subprocess
import sys
import time


REQUEST_RECORD = Path("docs/plans/latest-task-request.md")
DEFAULT_MAX_RUNS = 25
CODEX_MODEL = "gpt-5.4"
CODEX_REASONING_EFFORT = "xhigh"
CODEX_CONTEXT_WINDOW = 1050000


@dataclass(slots=True)
class HandoffInput:
    task_id: str
    status: str
    summary: str
    verification: list[str]
    blocking_issues: list[str]
    next_task: str | None
    read_first: list[str]
    constraints: list[str]


@dataclass(slots=True)
class CompletionRequest:
    worktree: Path
    branch: str
    plan_path: Path
    task_id: str
    summary: str
    verification_commands: list[str]
    read_first: list[str]
    constraints: list[str]
    blocking_issues: list[str]
    handoff_out: Path | None = None


@dataclass(slots=True)
class CompletionResult:
    status: str
    handoff_path: Path
    next_task: str | None
    prompt: str
    main_worktree: Path
    handoff_commit: str | None = None
    cleanup_warning: str | None = None


@dataclass(slots=True)
class HandoffRecord:
    path: Path
    status: str
    next_task: str
    prompt: str


@dataclass(slots=True, frozen=True)
class HandoffSnapshot:
    mtime_ns: int
    size: int


@dataclass(slots=True)
class VerificationFailure(Exception):
    command: str
    results: list[str]


@dataclass(slots=True)
class MergeFailure(Exception):
    branch: str


def read_prompt_text(prompt_file: Path) -> str:
    prompt_bytes = prompt_file.read_bytes()
    attempted: list[str] = []
    encodings = ["utf-8", "utf-8-sig", locale.getpreferredencoding(False)]
    if os.name == "nt":
        encodings.append("cp1252")

    seen: set[str] = set()
    for encoding in encodings:
        normalized = encoding.lower()
        if normalized in seen:
            continue
        seen.add(normalized)
        attempted.append(encoding)
        try:
            return prompt_bytes.decode(encoding).rstrip()
        except UnicodeDecodeError:
            continue

    attempted_text = ", ".join(attempted)
    raise ValueError(
        f"Prompt file is not valid text in any supported encoding ({attempted_text}): "
        f"{prompt_file}"
    )


def record_latest_task_request(prompt_file: Path) -> str:
    prompt_text = read_prompt_text(prompt_file)
    REQUEST_RECORD.parent.mkdir(parents=True, exist_ok=True)
    REQUEST_RECORD.write_text(
        "# Latest Task Request\n\n"
        f"Prompt source: `{prompt_file}`\n\n"
        "```text\n"
        f"{prompt_text}\n"
        "```\n",
        encoding="utf-8",
    )
    return prompt_text


def build_initial_prompt(repo_root: Path, prompt_file: Path, prompt_text: str) -> str:
    return (
        f"Continue implementation in {repo_root}.\n\n"
        "Read first:\n"
        f"- {repo_root / 'AGENTS.md'}\n"
        f"- {repo_root / 'docs' / 'index.md'}\n"
        f"- {repo_root / 'docs' / 'development.md'}\n"
        f"- {repo_root / 'docs' / 'workflows' / 'task-completion-handoff.md'}\n"
        f"- {repo_root / 'skills' / 'task-completion-handoff' / 'SKILL.md'}\n"
        f"- {repo_root / 'harness' / 'repo-config.yaml'}\n"
        f"- {repo_root / REQUEST_RECORD}\n\n"
        "Current context:\n"
        f"- The incoming product prompt came from {prompt_file}.\n"
        f"- The product request is recorded in docs/plans/latest-task-request.md at {repo_root / REQUEST_RECORD}.\n"
        "- This target repo is the system of record. Do not rely on control-repo docs or scripts.\n\n"
        "Goal:\n"
        f"{prompt_text}\n\n"
        "Execution mode:\n"
        "- If the repository needs product-specific design and implementation plan docs, create them first in repo-local docs and commit them before implementation.\n"
        "- Then execute task-by-task without pausing for human check-ins unless blocked by a real issue that cannot be resolved from repo-local docs or the codebase.\n"
        "- Re-check git status before each task.\n"
        "- Use an isolated worktree/branch from main for each task.\n"
        "- Follow strict TDD.\n"
        "- Run the blocking spec-review gate and the blocking code-quality review gate before handoff.\n"
        "- Run fresh verification before claiming completion.\n"
        "- Use scripts/complete-and-handoff.py when a task is ready.\n"
        "- The repo-local launcher will start the next fresh Codex run from the generated handoff prompt.\n"
    )


def add_launcher_boundary(prompt_text: str) -> str:
    return (
        f"{prompt_text.rstrip()}\n\n"
        "Run boundary:\n"
        "- For this run only, stop after you write one repo-local handoff artifact with scripts/complete-and-handoff.py, or when you hit a real blocker that prevents that handoff.\n"
        "- Do not resume or reuse prior session state. The repo-local launcher will start the next fresh Codex run from the generated handoff prompt.\n"
    )


def run_start_task_loop(
    *,
    repo_root: Path,
    prompt_file: Path,
    max_runs: int,
    stdout: object,
    stderr: object,
) -> int:
    prompt_text = record_latest_task_request(prompt_file)
    print(f"Recorded task request at {REQUEST_RECORD.as_posix()}", file=stdout)

    known_handoffs = list_handoffs(repo_root)
    next_prompt = build_initial_prompt(repo_root, prompt_file, prompt_text)

    for run_number in range(1, max_runs + 1):
        result, last_message_path = run_codex_exec(
            repo_root=repo_root,
            prompt_text=add_launcher_boundary(next_prompt),
            run_number=run_number,
        )
        handoff, known_handoffs = newest_handoff(repo_root, known_handoffs)
        if handoff is None:
            print(
                "Codex run did not produce a new repo-local handoff artifact. "
                f"See {last_message_path}",
                file=stderr,
            )
            return result.returncode or 1

        parsed = parse_handoff(handoff)
        if parsed.status == "ready":
            if (
                parsed.next_task == "Plan complete"
                or parsed.prompt.startswith("The implementation plan is complete.")
            ):
                print(f"Workflow complete at {parsed.path.as_posix()}", file=stdout)
                return 0
            next_prompt = parsed.prompt
            continue

        if parsed.status in {"blocked", "verification_failed", "merge_failed"}:
            print(
                f"Workflow stopped with status {parsed.status} at {parsed.path.as_posix()}",
                file=stderr,
            )
            return result.returncode or 1

        print(
            f"Unsupported handoff status {parsed.status!r} at {parsed.path.as_posix()}",
            file=stderr,
        )
        return 1

    print(
        f"Exceeded the maximum run count ({max_runs}) without completing the plan.",
        file=stderr,
    )
    return 1


def list_handoffs(repo_root: Path) -> dict[Path, HandoffSnapshot]:
    snapshots: dict[Path, HandoffSnapshot] = {}
    for worktree in list_worktrees(repo_root):
        handoff_dir = worktree / "docs" / "handoffs"
        if not handoff_dir.exists():
            continue
        for path in handoff_dir.glob("*.md"):
            if path.name == ".gitkeep":
                continue
            stat = path.stat()
            snapshots[path.resolve()] = HandoffSnapshot(
                mtime_ns=stat.st_mtime_ns,
                size=stat.st_size,
            )
    return snapshots


def newest_handoff(
    repo_root: Path,
    known_handoffs: dict[Path, HandoffSnapshot],
) -> tuple[Path | None, dict[Path, HandoffSnapshot]]:
    current_handoffs = list_handoffs(repo_root)
    changed = [
        path
        for path, snapshot in current_handoffs.items()
        if known_handoffs.get(path) != snapshot
    ]
    if not changed:
        return None, current_handoffs
    newest = max(
        changed,
        key=lambda path: (
            current_handoffs[path].mtime_ns,
            current_handoffs[path].size,
            str(path),
        ),
    )
    return newest, current_handoffs


def list_worktrees(repo_root: Path) -> tuple[Path, ...]:
    completed = subprocess.run(
        ["git", "worktree", "list", "--porcelain"],
        cwd=repo_root,
        check=False,
        capture_output=True,
        text=True,
    )
    if completed.returncode != 0:
        return (repo_root.resolve(),)

    worktrees: list[Path] = []
    for line in completed.stdout.splitlines():
        if line.startswith("worktree "):
            worktrees.append(Path(line.removeprefix("worktree ").strip()).resolve())
    return tuple(worktrees) or (repo_root.resolve(),)


def parse_handoff(path: Path) -> HandoffRecord:
    text = path.read_text(encoding="utf-8")
    return HandoffRecord(
        path=path,
        status=extract_section(text, "Status").strip(),
        next_task=extract_section(text, "Next Task").strip(),
        prompt=extract_section(text, "Prompt").strip(),
    )


def extract_section(markdown: str, heading: str) -> str:
    match = re.search(
        rf"^## {re.escape(heading)}\n\n(.*?)(?=^## |\Z)",
        markdown,
        flags=re.MULTILINE | re.DOTALL,
    )
    if match is None:
        raise ValueError(f"missing handoff section: {heading}")
    return match.group(1).rstrip()


def run_codex_exec(
    *,
    repo_root: Path,
    prompt_text: str,
    run_number: int,
) -> tuple[subprocess.CompletedProcess[str], Path]:
    codex_cli = resolve_codex_cli()
    output_dir = repo_root / ".git" / "start-task"
    output_dir.mkdir(parents=True, exist_ok=True)
    last_message_path = output_dir / f"run-{run_number}-last-message.md"
    command = [
        codex_cli,
        "-a",
        "never",
        "exec",
        "-m",
        CODEX_MODEL,
        "-c",
        f'model_reasoning_effort="{CODEX_REASONING_EFFORT}"',
        "-c",
        f"model_context_window={CODEX_CONTEXT_WINDOW}",
        "-s",
        "danger-full-access",
        "-C",
        str(repo_root),
        "-o",
        str(last_message_path),
        "-",
    ]
    result = subprocess.run(
        command,
        cwd=repo_root,
        check=False,
        input=prompt_text,
        text=True,
    )
    return result, last_message_path


def resolve_codex_cli() -> str:
    configured = os.environ.get("CODEX_CLI")
    candidate = configured or ("codex.cmd" if os.name == "nt" else "codex")
    if Path(candidate).exists():
        return candidate
    resolved = shutil.which(candidate)
    if resolved is None:
        raise FileNotFoundError(
            "Could not find the Codex CLI executable. "
            f"Set CODEX_CLI or install {candidate}."
        )
    return resolved


def render_handoff_markdown(handoff: HandoffInput) -> str:
    verification_lines = "\n".join(f"- {item}" for item in handoff.verification)
    blocking_issues = handoff.blocking_issues or ["none"]
    blocking_lines = "\n".join(f"- {item}" for item in blocking_issues)
    read_first_lines = "\n".join(f"- {path}" for path in handoff.read_first)
    constraints_lines = "\n".join(f"- {item}" for item in handoff.constraints)
    prompt = render_next_agent_prompt(handoff)
    next_task = handoff.next_task or "Plan complete"
    return (
        "# Task Completion Handoff\n\n"
        f"## Status\n\n{handoff.status}\n\n"
        f"## Summary\n\n{handoff.summary}\n\n"
        f"## Verification\n\n{verification_lines}\n\n"
        f"## Blocking Issues\n\n{blocking_lines}\n\n"
        f"## Next Task\n\n{next_task}\n\n"
        f"## Read First\n\n{read_first_lines}\n\n"
        f"## Constraints\n\n{constraints_lines}\n\n"
        f"## Prompt\n\n{prompt}\n"
    )


def render_next_agent_prompt(handoff: HandoffInput) -> str:
    read_first = "\n".join(f"- {path}" for path in handoff.read_first)
    constraints = "\n".join(f"- {item}" for item in handoff.constraints)
    if handoff.next_task is None:
        return (
            "The implementation plan is complete.\n\n"
            "Read first:\n"
            f"{read_first}\n\n"
            "Constraints:\n"
            f"{constraints}"
        )
    return (
        "Continue implementation in this repository.\n\n"
        "Read first:\n"
        f"{read_first}\n\n"
        "Continue at:\n"
        f"- {handoff.next_task}\n\n"
        "Constraints:\n"
        f"{constraints}"
    )


def write_handoff(output: Path, handoff: HandoffInput) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(render_handoff_markdown(handoff), encoding="utf-8")


def validate_branch_name(branch: str) -> str:
    if branch == "main":
        raise ValueError("branch must not be main")
    return branch


def extract_next_task(plan_path: Path, current_task_id: str) -> str | None:
    match = re.search(r"(\d+)", current_task_id)
    if match is None:
        raise ValueError(f"task id must include a number: {current_task_id}")

    current_number = int(match.group(1))
    headings = re.findall(
        r"^### Task (\d+): (.+)$",
        plan_path.read_text(encoding="utf-8"),
        flags=re.MULTILINE,
    )

    for number_text, title in headings:
        if int(number_text) == current_number + 1:
            return f"Task {number_text}: {title}"

    return None


def complete_task(request: CompletionRequest) -> CompletionResult:
    validate_branch_name(request.branch)
    next_task = extract_next_task(request.plan_path, request.task_id)
    main_worktree = find_branch_worktree(request.worktree, "main")
    ready_handoff_path = request.handoff_out or default_handoff_path(
        base_dir=main_worktree,
        task_id=request.task_id,
    )
    ensure_handoff_path_within_main(
        handoff_path=ready_handoff_path,
        main_worktree=main_worktree,
    )

    try:
        verification = run_verification_commands(
            request.verification_commands,
            cwd=request.worktree,
        )
    except VerificationFailure as exc:
        handoff_path = default_handoff_path(
            base_dir=request.worktree,
            task_id=request.task_id,
        )
        failure_handoff = HandoffInput(
            task_id=request.task_id,
            status="verification_failed",
            summary=request.summary,
            verification=[*exc.results, f"{exc.command} -> failed"],
            blocking_issues=["verification command failed"],
            next_task=next_task,
            read_first=request.read_first,
            constraints=request.constraints,
        )
        write_handoff(handoff_path, failure_handoff)
        return CompletionResult(
            status="verification_failed",
            handoff_path=handoff_path,
            next_task=next_task,
            prompt=render_next_agent_prompt(failure_handoff),
            main_worktree=main_worktree,
        )

    ensure_expected_branch(request.worktree, request.branch)
    ensure_clean_git_status(request.worktree, "feature worktree")
    ensure_clean_git_status(main_worktree, "main worktree")

    handoff = HandoffInput(
        task_id=request.task_id,
        status="blocked" if request.blocking_issues else "ready",
        summary=request.summary,
        verification=verification,
        blocking_issues=request.blocking_issues,
        next_task=next_task,
        read_first=request.read_first,
        constraints=request.constraints,
    )
    if request.blocking_issues:
        handoff_path = default_handoff_path(
            base_dir=request.worktree,
            task_id=request.task_id,
        )
        write_handoff(handoff_path, handoff)
    else:
        try:
            merge_branch_into_main(main_worktree=main_worktree, branch=request.branch)
        except MergeFailure as exc:
            handoff_path = default_handoff_path(
                base_dir=request.worktree,
                task_id=request.task_id,
            )
            failure_handoff = HandoffInput(
                task_id=request.task_id,
                status="merge_failed",
                summary=request.summary,
                verification=verification,
                blocking_issues=[f"merge failed for branch {exc.branch}"],
                next_task=next_task,
                read_first=request.read_first,
                constraints=request.constraints,
            )
            write_handoff(handoff_path, failure_handoff)
            return CompletionResult(
                status="merge_failed",
                handoff_path=handoff_path,
                next_task=next_task,
                prompt=render_next_agent_prompt(failure_handoff),
                main_worktree=main_worktree,
            )
        handoff_path = ready_handoff_path
        write_handoff(handoff_path, handoff)
        handoff_commit = commit_ready_handoff(
            main_worktree=main_worktree,
            handoff_path=handoff_path,
            task_id=request.task_id,
        )
        cleanup_warning: str | None = None
        try:
            remove_worktree(main_worktree=main_worktree, worktree=request.worktree)
        except subprocess.CalledProcessError as exc:
            cleanup_warning = render_cleanup_warning(exc)
        return CompletionResult(
            status=handoff.status,
            handoff_path=handoff_path,
            next_task=next_task,
            prompt=render_next_agent_prompt(handoff),
            main_worktree=main_worktree,
            handoff_commit=handoff_commit,
            cleanup_warning=cleanup_warning,
        )

    return CompletionResult(
        status=handoff.status,
        handoff_path=handoff_path,
        next_task=next_task,
        prompt=render_next_agent_prompt(handoff),
        main_worktree=main_worktree,
    )


def default_handoff_path(base_dir: Path, task_id: str) -> Path:
    return base_dir / "docs" / "handoffs" / f"task-{task_id}.md"


def ensure_handoff_path_within_main(handoff_path: Path, main_worktree: Path) -> None:
    try:
        handoff_path.relative_to(main_worktree)
    except ValueError as exc:
        raise ValueError("handoff_out must stay within the main worktree") from exc


def find_branch_worktree(worktree: Path, branch: str) -> Path:
    listed = subprocess.run(
        ["git", "worktree", "list", "--porcelain"],
        cwd=worktree,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.splitlines()

    current_path: Path | None = None
    for line in listed:
        if line.startswith("worktree "):
            current_path = Path(line.removeprefix("worktree ").strip())
        elif line == f"branch refs/heads/{branch}" and current_path is not None:
            return current_path

    raise ValueError(f"no worktree found for branch {branch}")


def run_verification_commands(commands: list[str], cwd: Path) -> list[str]:
    results: list[str] = []
    for command in commands:
        completed = subprocess.run(
            command,
            cwd=cwd,
            shell=True,
            check=False,
            capture_output=True,
            text=True,
        )
        if completed.returncode != 0:
            raise VerificationFailure(command=command, results=results)
        results.append(f"{command} -> passed")
    return results


def ensure_expected_branch(worktree: Path, expected_branch: str) -> None:
    current_branch = subprocess.run(
        ["git", "rev-parse", "--abbrev-ref", "HEAD"],
        cwd=worktree,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()
    if current_branch != expected_branch:
        raise ValueError(
            f"worktree branch mismatch: expected {expected_branch}, got {current_branch}"
        )


def ensure_clean_git_status(worktree: Path, label: str) -> None:
    status = subprocess.run(
        ["git", "status", "--porcelain"],
        cwd=worktree,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()
    if status:
        raise ValueError(f"{label} is not clean")


def merge_branch_into_main(main_worktree: Path, branch: str) -> None:
    completed = subprocess.run(
        ["git", "merge", "--no-edit", branch],
        cwd=main_worktree,
        check=False,
        capture_output=True,
        text=True,
    )
    if completed.returncode == 0:
        return

    subprocess.run(
        ["git", "merge", "--abort"],
        cwd=main_worktree,
        check=False,
        capture_output=True,
        text=True,
    )
    raise MergeFailure(branch=branch)


def commit_ready_handoff(main_worktree: Path, handoff_path: Path, task_id: str) -> str:
    relative_path = handoff_path.relative_to(main_worktree)
    subprocess.run(
        ["git", "add", "--", str(relative_path)],
        cwd=main_worktree,
        check=True,
        capture_output=True,
        text=True,
    )
    subprocess.run(
        ["git", "commit", "-m", f"docs: add task {task_id} handoff"],
        cwd=main_worktree,
        check=True,
        capture_output=True,
        text=True,
    )
    return subprocess.run(
        ["git", "rev-parse", "HEAD"],
        cwd=main_worktree,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()


def remove_worktree(main_worktree: Path, worktree: Path) -> None:
    command = ["git", "worktree", "remove", "--force", str(worktree)]
    attempts = 3
    for attempt in range(1, attempts + 1):
        try:
            subprocess.run(
                command,
                cwd=main_worktree,
                check=True,
                capture_output=True,
                text=True,
            )
            return
        except subprocess.CalledProcessError as exc:
            if attempt == attempts or not is_transient_worktree_remove_error(exc):
                raise
            time.sleep(0.1 * attempt)


def is_transient_worktree_remove_error(exc: subprocess.CalledProcessError) -> bool:
    stderr = (exc.stderr or "").lower()
    transient_signals = (
        "permission denied",
        "access is denied",
        "used by another process",
        "being used by another process",
        "device or resource busy",
    )
    return any(signal in stderr for signal in transient_signals)


def render_cleanup_warning(exc: subprocess.CalledProcessError) -> str:
    command = exc.cmd if isinstance(exc.cmd, list) else [str(exc.cmd)]
    details = (exc.stderr or exc.stdout or f"exit code {exc.returncode}").strip()
    return f"Cleanup warning: {' '.join(command)} failed: {details}"
