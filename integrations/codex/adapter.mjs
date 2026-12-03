// OpenAI Codex adapter. Locations and the custom agent format were checked against the Codex skills
// and subagents documentation (developers.openai.com/codex/skills, learn.chatgpt.com/docs/agent-configuration/subagents).
export const ADAPTER = {
  id: 'codex',
  label: 'OpenAI Codex',
  scopes: {
    project: { skillDir: '.agents/skills/gamedna', agentDir: '.codex/agents' },
    global: { skillDir: '.agents/skills/gamedna', agentDir: '.codex/agents' },
  },
  legacyManifest: null,
  agentDistribution: 'distributions/codex/agents',
  agentExtension: '.toml',
  libraryLocations: '.agents/skills/gamedna in the repository, or ~/.agents/skills/gamedna for the user',
  nativeDiscovery: 'Codex scans .agents/skills from the working directory up to the repository root, and ~/.agents/skills for the user. It loads each skill name, description and path first, then the full SKILL.md when it selects the skill.',
  customAgents: 'TOML files in .codex/agents/ (project) or ~/.codex/agents/ (user). Required fields: name, description, developer_instructions. The adapter sets no model, sandbox or permissions, so the parent session decides them.',
  powerNote: null,
  /** Codex custom agent file: TOML with required fields only. */
  renderAgent(role, prompt) {
    if (prompt.includes("'''")) throw new Error(`role ${role.id} contains ''' and cannot be written as a TOML literal string`);
    return [
      `name = ${JSON.stringify(role.id)}`,
      `description = ${JSON.stringify(role.description)}`,
      "developer_instructions = '''",
      prompt.replace(/\n$/, ''),
      "'''",
      '',
    ].join('\n');
  },
};

export default ADAPTER;
