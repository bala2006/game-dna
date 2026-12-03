// Claude Code adapter. Locations were checked against the Claude Code skills and subagents
// documentation (code.claude.com/docs/en/skills and code.claude.com/docs/en/sub-agents).
export const ADAPTER = {
  id: 'claude-code',
  label: 'Claude Code',
  scopes: {
    project: { skillDir: '.claude/skills/gamedna', agentDir: '.claude/agents' },
    global: { skillDir: '.claude/skills/gamedna', agentDir: '.claude/agents' },
  },
  legacyManifest: null,
  agentDistribution: 'distributions/claude-code/agents',
  agentExtension: '.md',
  libraryLocations: '.claude/skills/gamedna in the project, or ~/.claude/skills/gamedna for the user',
  nativeDiscovery: 'Claude Code loads personal skills from ~/.claude/skills/ and project skills from .claude/skills/. Skills in a subfolder load when Claude first works in that folder.',
  customAgents: 'Markdown files with frontmatter in .claude/agents/ or ~/.claude/agents/. The adapter sets name and description only, so the agent inherits the session tools and model. No skills are preloaded.',
  powerNote: null,
  /** Claude Code subagent file: Markdown with name and description in frontmatter. */
  renderAgent(role, prompt) {
    return `---\nname: ${role.id}\ndescription: ${JSON.stringify(role.description)}\n---\n\n${prompt}`;
  },
};

export default ADAPTER;
