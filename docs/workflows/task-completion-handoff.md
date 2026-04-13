# Task Completion Handoff

This workflow verifies a completed task, merges its branch into `main`, writes a handoff artifact, and spawns the next sub-agent with fresh context.

## Purpose

Use this workflow when a worktree task has passed its required checks and is ready for a blocking review gate. The workflow keeps the repository as the system of record for what was merged and what the next agent should do.

## Inputs

- current task worktree path
- current task branch name
- implementation plan path
- task id
- task summary
- repeated verification commands
- repeated blocking review issues when present
- read-first file paths for the next agent
- execution constraints for the next agent

## Command

Run `scripts/complete-and-handoff.py` after the blocking review gate is complete.

```text
python scripts/complete-and-handoff.py \
  --worktree <feature-worktree> \
  --branch <feature-branch> \
  --plan <docs/plans/...md> \
  --task-id <task-number> \
  --summary <merged-task-summary> \
  --verification-command "<command>" \
  --read-first <path> \
  --constraint "<constraint>"
```

## Behavior

1. Run the verification commands in the feature worktree.
2. Refuse to merge from `main`.
3. Refuse to merge when the feature worktree or `main` worktree is dirty.
4. Write blocked or failed handoffs in the feature worktree so `main` stays clean.
5. Merge the feature branch into local `main` for `ready` outcomes.
6. Write the `ready` handoff artifact under `main/docs/handoffs/`.
7. auto-commit the `ready` handoff to `main`.
8. Remove the completed worktree only after the merge and handoff commit succeed.
9. Retry completed-worktree cleanup on transient removal failures and emit a cleanup warning if cleanup still fails after a successful merge and handoff commit.

## Follow-On Agent

After the script returns `ready`, the orchestrating agent should read the handoff artifact, extract the generated prompt, and spawn the next sub-agent with:

- `fork_context=false`
- `model="gpt-5.4"`
- `reasoning_effort="xhigh"`
