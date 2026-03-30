import { createClaudeCodeMemorySkill } from "../src/index.js";

const skill = createClaudeCodeMemorySkill({
  entityId: process.env.ALETHEIA_ENTITY_ID || "shared-user"
});

console.log(skill.instructions);

const recent = await skill.client.recent();
console.log(JSON.stringify(recent, null, 2));

