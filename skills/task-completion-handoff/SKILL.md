---
name: task-completion-handoff
description: Complete a verified task, merge it to main, write a handoff prompt, and spawn the next sub-agent with fresh context.
---

# Task Completion Handoff

Use this workflow after implementation is complete and before starting the next task.

## Steps

1. Run the required verification commands fresh in the task worktree.
2. Run the blocking review gate.
3. If any blocking issue exists, call `scripts/complete-and-handoff.py` with `--blocking-issue` entries so the repo still gets a failure handoff in the feature worktree.
4. If no blocking issue exists, call `scripts/complete-and-handoff.py` without blocking issues so it can merge the branch into `main` and auto-commit the `ready` handoff.
5. Read the generated handoff artifact from `docs/handoffs/`.
6. Spawn the next sub-agent with `fork_context=false`, `model="gpt-5.4"`, and `reasoning_effort="xhigh"`.
7. Pass only the generated prompt and the explicit read-first file paths to the new sub-agent.

## Rules

- Never merge directly from `main`.
- Never leave a successful `ready` handoff uncommitted on `main`.
- Never skip the blocking review gate.
- Never spawn the next sub-agent from inherited thread history.
- Always use the generated repo-local handoff prompt as the handoff source of truth.
