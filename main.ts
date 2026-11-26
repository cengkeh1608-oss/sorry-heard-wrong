import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Sorry \u2014 you said 'wake me at 7', I heard 'wake me in July'. It is July now. Good morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${text.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
