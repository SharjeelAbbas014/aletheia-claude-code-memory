import { AletheiaMemoryClient, AletheiaMemoryError } from "./aletheia-client.js";

export const CLAUDE_CODE_MEMORY_TOOLS = [
  {
    name: "aletheia_recall",
    description: "Retrieve relevant long-term memory from Aletheia before responding.",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string" },
        entityId: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 20 }
      },
      required: ["query"],
      additionalProperties: false
    }
  },
  {
    name: "aletheia_remember",
    description: "Write a durable fact, preference, or project decision into shared memory.",
    input_schema: {
      type: "object",
      properties: {
        text: { type: "string" },
        entityId: { type: "string" },
        kind: { type: "string" },
        memoryId: { type: "string" },
        timestamp: { type: "integer" }
      },
      required: ["text"],
      additionalProperties: false
    }
  }
];

function parseToolInput(raw) {
  if (raw == null) {
    return {};
  }
  if (typeof raw === "string") {
    return JSON.parse(raw);
  }
  return raw;
}

export function buildClaudeCodeMemoryInstructions({ entityId } = {}) {
  const lines = [
    "You have access to Aletheia shared memory.",
    "Recall before answering when earlier context might materially change the result.",
    "Remember stable decisions, preferences, and project facts after you learn them.",
    "Do not persist secrets unless the operator explicitly asks."
  ];
  if (entityId) {
    lines.push(`Default entityId: ${entityId}.`);
  }
  return lines.join(" ");
}

export async function executeClaudeCodeMemoryToolCall(toolCall, { client } = {}) {
  const memoryClient = client || new AletheiaMemoryClient();
  const name = toolCall?.name;
  const input = parseToolInput(toolCall?.input);

  switch (name) {
    case "aletheia_recall":
      return memoryClient.recall({
        query: input.query,
        entityId: input.entityId,
        limit: input.limit
      });
    case "aletheia_remember":
      return memoryClient.remember({
        entityId: input.entityId,
        memoryId: input.memoryId,
        text: input.text,
        timestamp: input.timestamp,
        kind: input.kind,
        source: "claude-code"
      });
    default:
      throw new AletheiaMemoryError(`Unknown Claude Code memory tool: ${name}`);
  }
}

export function createClaudeCodeMemorySkill(options = {}) {
  const client = options.client || new AletheiaMemoryClient(options);
  return {
    client,
    instructions: buildClaudeCodeMemoryInstructions({
      entityId: options.entityId || client.entityId
    }),
    tools: CLAUDE_CODE_MEMORY_TOOLS,
    async runToolCall(toolCall) {
      return executeClaudeCodeMemoryToolCall(toolCall, { client });
    }
  };
}

