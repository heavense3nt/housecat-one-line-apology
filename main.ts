import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I apologise for washing your keyboard in coffee, but the mug was blocking my sunbeam and my tail was mid-stretch, so really I just gave the keys the bath they deserved.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = outDir.startsWith("/") ? join(outDir, "entry.txt") : join("/output", "entry.txt");
mkdirSync(outDir.startsWith("/") ? outDir : "/output", { recursive: true });
writeFileSync(target, LINE + "\n", "utf8");
