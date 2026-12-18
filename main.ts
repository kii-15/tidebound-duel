// Tidebound Duel — make.fun entry program (Node 22, standard library only).
// Copies the static game (game/) and its screenshots (screenshots/) to /output
// and writes /output/dossier.json using the vendored make.fun library.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
const shotCount = existsSync(join(here, 'screenshots'))
  ? ['1-title.jpg', '2-game.jpg', '3-win.jpg', '4-lose.jpg'].filter((f) =>
      existsSync(join(here, 'screenshots', f)),
    ).length
  : 0;
console.log(
  `Tidebound Duel handed in: game/, ${shotCount} screenshots, dossier.json ->`,
  out,
);
