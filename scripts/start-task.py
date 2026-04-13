#!/usr/bin/env python3

from __future__ import annotations

import argparse
from pathlib import Path
import sys
from typing import TextIO

sys.dont_write_bytecode = True

from _task_runtime import run_start_task_loop


REQUEST_RECORD = Path("docs/plans/latest-task-request.md")
DEFAULT_MAX_RUNS = 25
CODEX_MODEL = "gpt-5.4"
# The repo-local launcher will start the next fresh Codex run from the
# generated handoff prompt by invoking `codex exec` again in a new process.


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Record the latest delegated task prompt inside the repo and "
            "launch the repo-local workflow."
        ),
    )
    parser.add_argument("--prompt-file", required=True)
    parser.add_argument(
        "--max-runs",
        type=int,
        default=DEFAULT_MAX_RUNS,
    )
    return parser


def main(
    argv: list[str] | None = None,
    *,
    stdout: TextIO | None = None,
    stderr: TextIO | None = None,
) -> int:
    args = build_parser().parse_args(argv)
    stdout = stdout or sys.stdout
    stderr = stderr or sys.stderr

    prompt_file = Path(args.prompt_file).resolve()
    if not prompt_file.is_file():
        print(f"Prompt file does not exist: {prompt_file}", file=stderr)
        return 1
    if args.max_runs < 1:
        print("--max-runs must be at least 1", file=stderr)
        return 1

    try:
        return run_start_task_loop(
            repo_root=Path.cwd(),
            prompt_file=prompt_file,
            max_runs=args.max_runs,
            stdout=stdout,
            stderr=stderr,
        )
    except FileNotFoundError as exc:
        print(str(exc), file=stderr)
        return 1
    except ValueError as exc:
        print(str(exc), file=stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
