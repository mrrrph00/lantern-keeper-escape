// The Lantern Keeper — escape room entrypoint (Node 22, stdlib only).
// A storm has locked the lighthouse keeper in his own room behind three
// locks: brass under the logbook, iron behind the harbour keypad whose
// code the tide chart circles in plain sight, and silver inside the dial
// safe whose combination the painting's three beams carry. This program
// hands the game in: it copies the static game and its screenshots into
// the output directory and writes the judge's dossier with the vendored
// make.fun game library from the official competition kit, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

if (!existsSync(join(root, "game", "index.html"))) {
  throw new Error("game/index.html missing");
}
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));

writeFileSync(join(out, "dossier.json"), buildDossier(out, { text_max_bytes: 163840 }));
console.log("The Lantern Keeper dossier written to", out);
