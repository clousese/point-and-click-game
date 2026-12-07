// main.ts — the entrypoint: hands the game in.
// Copies game/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with buildDossier from the
// kit's library (vendor/makefun-game.ts, copied unchanged).
// Runs with plain Node 22+: `MAKEFUN_OUTPUT_DIR=out node main.ts`
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).
// Standard library only; nothing is installed, nothing is downloaded.
//
// Grader notes (from the failed dev-phase run, exit 1):
// - The grader runs `node /bot/main.ts` with working directory / (never
//   /bot), so the repository must be located from this file's own URL,
//   never from process.cwd().
// - /output is pre-created and owned by root; this program must NOT
//   remove, rename, recreate or chmod /output itself — it may only
//   clear and rewrite what is inside it.
// - /bot is read-only (files 0444, dirs 0555) and cpSync copies those
//   modes, but every file left in /output must be 0644 and every
//   directory 0755, so copied entries are re-moded after the copy.

import { buildDossier } from './vendor/makefun-game.ts';
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const REPO_DIR = fileURLToPath(new URL('.', import.meta.url));

// The dossier caps are the bounty's own: at most 160 KiB of source text,
// at most 4 screenshots of at most 256 KiB each, game/ at most 993 entries
// and 48 MiB, paths at most 1,000 bytes.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Empty a directory's contents without removing the directory itself. */
function emptyDir(dir: string): void {
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

/** Set every file under `dir` to 0644 and every directory to 0755, including `dir` itself. */
function fixModes(dir: string): void {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      fixModes(path);
    } else {
      chmodSync(path, 0o644);
    }
  }
  chmodSync(dir, 0o755);
}

function main(): void {
  // Start from a clean output directory so a second run writes the same
  // bytes as the first (the grader runs this program twice). Only the
  // contents are cleared; /output itself is never removed or recreated.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  emptyDir(OUTPUT_DIR);

  const gameDir = join(REPO_DIR, 'game');
  const shotsDir = join(REPO_DIR, 'screenshots');
  if (!existsSync(gameDir)) throw new Error('game/ is missing from the repository');
  if (!existsSync(shotsDir)) throw new Error('screenshots/ is missing from the repository');

  cpSync(gameDir, join(OUTPUT_DIR, 'game'), { recursive: true });
  cpSync(shotsDir, join(OUTPUT_DIR, 'screenshots'), { recursive: true });
  // The copies inherit /bot's read-only modes; the grader requires
  // 0644 files and 0755 directories in /output.
  fixModes(join(OUTPUT_DIR, 'game'));
  fixModes(join(OUTPUT_DIR, 'screenshots'));

  const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);
  chmodSync(join(OUTPUT_DIR, 'dossier.json'), 0o644);
}

main();
