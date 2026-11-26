// Aldermere Statistics — the hand-in program (Node 22, standard library
// only). The site itself is plain static files in app/ (index.html, CSS and
// ES modules, no build step, nothing loaded over the network), and the
// screenshots in screenshots/ are real renders of it in a browser. This
// program copies both into the output directory and writes dossier.json,
// the summary the judge reads, with the vendored make.fun library.
// vendor/makefun-frontend.ts stays exactly as the kit shipped it: the
// scorer rebuilds the dossier with its own copy and compares byte for byte.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (see the kit's reference/gate.json): the text cap
// shapes the dossier bytes; the other caps refuse an entry the scorer would
// refuse (more than 4 screenshots or one over 256 KiB; more than 993 files
// and directories in app/ or 16 MiB of app files — app/ counts beside
// /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Say what was handed in, so a failed copy or a missing dossier is loud
// instead of silent: count the files that landed in /output.
const countFiles = (dir) => {
  let n = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    n += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return n;
};
const shots = readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.'));
console.log(`handed in: ${countFiles(join(out, 'app'))} app files, ${shots.length} screenshots, dossier.json`);
if (shots.length < 3 || shots.length > 4) throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
