// Kiro adapter. Locations and discovery behavior were checked against the Kiro skills and custom
// agents documentation (kiro.dev/docs/skills and kiro.dev/docs/custom-agents).
export const ADAPTER = {
  id: 'kiro',
  label: 'Kiro',
  scopes: {
    project: { skillDir: '.kiro/skills/gamedna', agentDir: '.kiro/agents' },
    // Kiro documents global skills in ~/.kiro/skills/. Custom agents are documented only for the workspace.
    global: { skillDir: '.kiro/skills/gamedna', agentDir: null },
  },
  legacyManifest: '.kiro/gamedna-install.json',
  agentDistribution: 'distributions/kiro/agents',
  agentExtension: '.json',
  libraryLocations: '.kiro/skills/gamedna in the project, or ~/.kiro/skills/gamedna for the user',
  nativeDiscovery: 'Kiro activates a skill when the request matches its description. A workspace skill overrides a global skill with the same name.',
  customAgents: 'JSON files in .kiro/agents/. Each lists skill:// resources. The adapter lists only the root skill, so agents load domain guides on demand.',
  powerNote: 'The Kiro Power (distributions/kiro-power) is an alternative to this install. Choose one, so GameDNA is not listed twice.',
  /** Kiro custom agent file: JSON, per the documented schema. */
  renderAgent(role, prompt, { skillUri }) {
    return `${JSON.stringify({
      name: role.id,
      description: role.description,
      tools: ['read', 'write', 'shell', 'web'],
      includePowers: false,
      resources: [skillUri],
      prompt,
    }, null, 2)}\n`;
  },
};

export default ADAPTER;
