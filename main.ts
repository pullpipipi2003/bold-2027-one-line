import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });

const ENTRY = "In 2027, central banks will hold more gold than US Treasuries because nobody distrusts a printing press like the people who run one.";

writeFileSync(out + '/entry.txt', ENTRY, 'utf8');
