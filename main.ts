import { mkdirSync, writeFileSync } from 'node:fs';

const text = "Sorry about the coffee on your keyboard; it was in my sunbeam, and I would absolutely spill it again.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', text, 'utf8');
