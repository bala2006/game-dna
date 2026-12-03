// <Host name> adapter. Check every location against the host's current documentation and cite the page here.
export const ADAPTER = {
  id: '<host-id>',
  label: '<Host label>',
  scopes: {
    project: { skillDir: '<folder under the project>', agentDir: '<folder for agent files, or null>' },
    global: { skillDir: '<folder under the home folder>', agentDir: null },
  },
  legacyManifest: null,
  agentDistribution: null, // set to 'distributions/<host>/agents' when the host has agent files
  agentExtension: null,    // for example '.md' or '.toml'
  libraryLocations: '<where the skill folder is on this host, both scopes>',
  nativeDiscovery: '<what the host discovers on its own, or unknown>',
  customAgents: '<the agent format and where it lives, or none>',
  powerNote: null,
  renderAgent: null,       // (role, prompt) => text, when agentExtension is set
};

export default ADAPTER;
