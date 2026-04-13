#!/usr/bin/env python3

from __future__ import annotations

import argparse
import os
from pathlib import Path
import sys
from typing import TextIO

sys.dont_write_bytecode = True

from _task_runtime import CompletionRequest, complete_task, find_branch_worktree


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description=(
            "Verify a completed task, merge its branch into main, "
            "write a handoff artifact, and prepare a prompt for the next agent."
        )
    )
    parser.add_argument("--worktree", required=True)
    parser.add_argument("--branch", required=True)
    parser.add_argument("--plan", required=True)
    parser.add_argument("--task-id", required=True)
    parser.add_argument("--summary", required=True)
    parser.add_argument("--verification-command", action="append", default=[])
    parser.add_argument("--read-first", action="append", default=[])
    parser.add_argument("--constraint", action="append", default=[])
    parser.add_argument("--blocking-issue", action="append", default=[])
    parser.add_argument(
        "--handoff-out",
        help="Optional ready-handoff output path under the main worktree.",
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

    worktree = Path(args.worktree).resolve()
    main_worktree = find_branch_worktree(worktree, "main")
    os.chdir(main_worktree)

    request = CompletionRequest(
        worktree=worktree,
        branch=args.branch,
        plan_path=Path(args.plan).resolve(),
        task_id=args.task_id,
        summary=args.summary,
        verification_commands=list(args.verification_command),
        read_first=list(args.read_first),
        constraints=list(args.constraint),
        blocking_issues=list(args.blocking_issue),
        handoff_out=Path(args.handoff_out).resolve() if args.handoff_out else None,
    )
    result = complete_task(request)

    print(f"status: {result.status}", file=stdout)
    print(f"handoff: {result.handoff_path}", file=stdout)
    if result.cleanup_warning:
        print(result.cleanup_warning, file=stderr)
    print(file=stdout)
    print(result.prompt, file=stdout)

    return 0 if result.status == "ready" else 1


if __name__ == "__main__":
    raise SystemExit(main())
