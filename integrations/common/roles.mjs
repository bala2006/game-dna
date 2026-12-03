// Reads the canonical role definitions and produces the host-neutral pieces that every host
// adapter reuses: the role's metadata and its prompt. Host adapters add only their own
// formatting and locations; they never edit the role text.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { parseFrontmatter } from '../../scripts/validate-knowledge.mjs';

/** Role definitions from library/gamedna/agents, sorted by id. */
export function loadRoles(root) {
  const dir = path.join(root, 'library', 'gamedna', 'agents');
  return readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => {
    const fm = parseFrontmatter(readFileSync(path.join(dir, f), 'utf8'));
    const data = fm.data ?? {};
    return { id: data.id, title: data.title, description: data.description, skills: data.skills ?? [], body: fm.body.trim() };
  });
}

/**
 * The prompt a host runs for a role. The preface tells the role where the library lives on that
 * host, because a host does not discover files relative to the skill.
 */
export function rolePrompt(role, { libraryLocations }) {
  const preface = [
    `You are the GameDNA ${role.title}. Your library root is the GameDNA skill folder on this host: ${libraryLocations}.`,
    'Resolve every path in the registry and in guides from that folder. Read the registry first and load only the guides your current decision needs.',
  ].join(' ');
  return `${preface}\n\n${role.body}\n`;
}
