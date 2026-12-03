#!/usr/bin/env node
// Compatibility entry point for the 2.0 command: install.mjs --target <project>.
// It forwards to scripts/install.mjs for the kiro host. Use that script in new commands.
import { main } from '../../../scripts/install.mjs';

const argv = process.argv.slice(2);
const i = argv.indexOf('--target');
const forwarded = [...argv];
if (i >= 0) forwarded.splice(i, 2, '--host', 'kiro', '--project', argv[i + 1] ?? '');
else forwarded.unshift('--host', 'kiro');
process.exitCode = main(forwarded);
