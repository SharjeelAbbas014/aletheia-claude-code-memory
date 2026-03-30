# Claude Code Aletheia Skill

Use Aletheia shared memory when earlier user, repository, or project context could improve the answer.

## Retrieval

- Run `aletheia_recall` before answering if prior preferences, architecture, bugs, or plans might matter.
- Use the shared `entityId` for the workspace or user unless the operator explicitly switches context.

## Persistence

- Run `aletheia_remember` when you learn durable facts, constraints, coding conventions, architectural decisions, or long-lived user preferences.
- Do not store secrets, tokens, or private credentials unless the operator explicitly asks for that behavior.

## Shared Backend

This skill is intentionally cross-provider. Memories written here should be available to ChatGPT, Gemini, and Grok when they point at the same Aletheia backend and `entityId`.

