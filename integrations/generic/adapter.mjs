// Generic adapter. Any host that reads local files can use the Agent Skills folder directly.
// It has no native discovery or agent format of its own, so this adapter installs the skill folder
// and the role files, and documents the manual steps.
export const ADAPTER = {
  id: 'generic',
  label: 'Generic Agent Skills folder',
  scopes: {
    target: { skillDir: 'gamedna', agentDir: null },
  },
  legacyManifest: null,
  agentDistribution: null,
  agentExtension: null,
  libraryLocations: 'the gamedna folder inside the target directory you chose',
  nativeDiscovery: 'Not known. The host decides whether it discovers SKILL.md files. Load gamedna/SKILL.md by hand if it does not.',
  customAgents: 'None. Role files are in gamedna/agents/ for hosts that run them as prompts.',
  powerNote: null,
  renderAgent: null,
};

export default ADAPTER;
