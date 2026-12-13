// Lantern Bay — entry program (Node 22, standard library only).
//
// The game itself is the static page in game/ (one self-contained
// index.html, no build step, no network). This program hands it in: it
// copies game/ and screenshots/ from beside this file into the output
// directory (/output in the grader, or $MAKEFUN_OUTPUT_DIR locally) and
// writes dossier.json there with buildDossier from the vendored
// make.fun library, under the competition's caps. Running it twice on
// the same tree writes byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: dossier text budget, at most 4 screenshots of at
// most 256 KiB each, and bounds on the game/ tree.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error('main.ts: ' + message);
  process.exit(1);
}

// Fail early with a plain-language reason for the mistakes a human is
// most likely to make, before buildDossier refuses in its own terms.
const gameDir = join(here, 'game');
if (!existsSync(join(gameDir, 'index.html'))) {
  fail('game/index.html is missing — the page a browser opens must sit at the root of game/');
}
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort()
  : [];
if (shots.length === 0) fail('screenshots/ holds no image — put 3 or 4 PNG/JPEG renders there');
if (shots.length > 4) fail(`screenshots/ holds ${shots.length} files — at most 4 are allowed`);
for (const name of shots) {
  const bytes = statSync(join(shotsDir, name)).size;
  if (bytes > 262144) fail(`screenshots/${name} is ${bytes} bytes — over the 256 KiB cap`);
}

mkdirSync(out, { recursive: true });
cpSync(gameDir, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

let dossier: string;
try {
  dossier = buildDossier(out, caps);
} catch (err) {
  if (err instanceof DossierError) fail('buildDossier refuses this entry: ' + err.message);
  throw err;
}
writeFileSync(join(out, 'dossier.json'), dossier);

// A short, sorted manifest so a human can eyeball exactly what was
// handed in; the dossier bytes themselves stay the source of truth.
function manifest(dir: string, prefix: string): string[] {
  const lines: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    const stats = statSync(path);
    if (stats.isDirectory()) lines.push(...manifest(path, prefix + name + '/'));
    else lines.push(`  ${prefix}${name}  (${stats.size} bytes)`);
  }
  return lines;
}
console.log('Lantern Bay handed in -> ' + out);
for (const line of manifest(join(out, 'game'), 'game/')) console.log(line);
for (const line of manifest(join(out, 'screenshots'), 'screenshots/')) console.log(line);
console.log(`  dossier.json  (${Buffer.byteLength(dossier)} bytes)`);
