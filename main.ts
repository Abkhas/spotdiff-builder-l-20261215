// THE TWO BAKERIES — entry program (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into /output
// (MAKEFUN_OUTPUT_DIR outside the grader) and writes dossier.json
// with the kit's buildDossier, so the judge's contact sheet and
// source outline come from exactly the shipped files: 20 bakeries
// in 5 districts, 260 changed details vs 200 lookalike pastries,
// 12 to find a bakery, bank the takings +900 or carry x2 for
// 1,800 or lose 900, wrong click -5s, name the dawn rival.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("dossier written: 20 bakeries, 260 changed details, bank +900 or carry x2");
