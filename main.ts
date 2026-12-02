const fs = require('node:fs');
const path = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'entry.txt'),
  // The joke is that air-fried food is crisped, yet defended as not "technically frying."
  'Object 7.3: Air Fryer, c. 2026. A small heated wind chamber in which humans crisped potatoes while insisting, at length, that the result was not technically frying.\n',
  'utf8'
);
