# Scripts

This directory holds stable machine-invocable entrypoints for the harness.

- `python scripts/start-task.py --prompt-file <prompt-file>`: records the product request, launches `codex exec`, and continues from repo-local handoff prompts with a fresh Codex run per task until the plan completes or blocks.
- `python scripts/complete-and-handoff.py ...`: repo-local completion handoff entrypoint for verified task merges and handoff artifacts.
