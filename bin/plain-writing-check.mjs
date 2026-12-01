#!/usr/bin/env node
// Reads a draft on stdin, prints one line per tell, exits 1 when any was found.
import { checkDraft } from '../src/index.mjs';

let text = '';
process.stdin.setEncoding('utf8');
for await (const chunk of process.stdin) text += chunk;
const flags = checkDraft(text);
for (const f of flags) console.log(f);
process.exit(flags.length ? 1 : 0);
