// The host registry. Adding a host means one adapter folder and one line here. No other file changes.
import kiro from './kiro/adapter.mjs';
import codex from './codex/adapter.mjs';
import claude from './claude-code/adapter.mjs';
import generic from './generic/adapter.mjs';

export const ADAPTERS = { kiro, codex, 'claude-code': claude, generic };
export const HOST_IDS = Object.keys(ADAPTERS).filter((id) => id !== 'generic');
