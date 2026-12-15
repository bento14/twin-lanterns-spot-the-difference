// Twin Lanterns hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ into the output
// directory and writes dossier.json with the kit's buildDossier, so
// the judge reads exactly the pictures and source shipped here.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import {
  copyFileSync, existsSync, mkdirSync, readdirSync, rmSync,
  statSync, writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Deterministic recursive copy: entries sorted by name, so two runs
// over the same repository produce byte-identical output trees.
function copyTree(fromDir: string, toDir: string): number {
  mkdirSync(toDir, { recursive: true });
  let copied = 0;
  for (const name of readdirSync(fromDir).sort()) {
    const from = join(fromDir, name);
    const to = join(toDir, name);
    if (statSync(from).isDirectory()) {
      copied += copyTree(from, to);
    } else {
      copyFileSync(from, to);
      copied++;
    }
  }
  return copied;
}

function clearOutputContents(dir: string): void {
  // Empty the directory's contents but never remove the directory
  // itself: the grader owns /output and expects it to stay put.
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function handIn(): void {
  for (const required of ["game/index.html", "screenshots"]) {
    if (!existsSync(join(repoRoot, required))) {
      throw new Error(`Twin Lanterns hand-in is missing ${required}`);
    }
  }
  clearOutputContents(outputDir);
  const gameFiles = copyTree(join(repoRoot, "game"), join(outputDir, "game"));
  const shots = copyTree(
    join(repoRoot, "screenshots"),
    join(outputDir, "screenshots"),
  );
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(
    `Twin Lanterns handed in: ${gameFiles} game files, ` +
    `${shots} screenshots, dossier ${dossier.length} bytes -> ${outputDir}`,
  );
}

handIn();
