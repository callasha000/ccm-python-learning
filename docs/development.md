# Development

This repository was bootstrapped with the harness contract baseline.

## Stable Entrypoints

- `python scripts/start-task.py --prompt-file <prompt-file>`: records the product request, launches the repo-local workflow with `codex exec`, and continues from handoff prompts with a fresh Codex run per task
- `python scripts/complete-and-handoff.py ...`: repo-local completion handoff entrypoint for verified task merges and handoff artifacts

## Workflow Docs

- `docs/workflows/task-completion-handoff.md`: task handoff procedure
