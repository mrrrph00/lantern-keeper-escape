// The Lantern Keeper — make.fun entrypoint (Node 22).
// Copies the static game into out/ so the harness can serve it offline.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const game = join(root, "game");
const out = join(root, "out");

if (!existsSync(join(game, "index.html"))) {
  throw new Error("game/index.html missing");
}
mkdirSync(out, { recursive: true });
cpSync(game, out, { recursive: true });
console.log("The Lantern Keeper ready in out/index.html");
