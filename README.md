# Aletheia Claude Code Memory

This repo scaffolds a Claude Code-facing Aletheia memory skill so Claude can retrieve and persist the same shared memory used by other model providers.

## Shared Cross-Provider Memory

Point Claude Code, ChatGPT, Gemini, and Grok at the same:

- `ALETHEIA_BASE_URL`
- `ALETHEIA_API_KEY`
- `ALETHEIA_ENTITY_ID`

That gives you one memory substrate across providers instead of four isolated histories.

## Repo Layout

- `CLAUDE.md`: Claude Code skill instructions
- `src/aletheia-client.js`: minimal Aletheia HTTP client
- `src/claude-code-memory.js`: Claude-specific tool wrapper and executor
- `examples/basic.js`: smoke example

## Usage

```js
import { createClaudeCodeMemorySkill } from "@aletheia/claude-code-memory";

const skill = createClaudeCodeMemorySkill({
  baseUrl: "http://143.110.246.15:3000",
  apiKey: "XXX1111AAA",
  entityId: "user-123"
});

const results = await skill.runToolCall({
  name: "aletheia_recall",
  input: {
    query: "What architectural constraints already exist?"
  }
});
```

Set `ALETHEIA_BASE_URL=http://143.110.246.15:3000` if you prefer environment-based configuration.
