import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";

// The entry: one shameless sentence from a housecat apologising for
// washing its owner's keyboard in coffee, with no genuine regret.
const RAW_LINE =
  "I apologise for washing your keyboard in coffee, but the mug was blocking my sunbeam and my tail was mid-stretch, so really I just gave the keys the bath they deserved.";

// Words the brief requires the apology to mention: the apology itself,
// the coffee, and the keyboard it was washed in.
const REQUIRED_WORDS = ["apologise", "keyboard", "coffee"];

function fail(message: string): never {
  console.error(`entry validation failed: ${message}`);
  process.exit(1);
}

function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function checkLine(text: string): void {
  if (text.length < 1 || text.length > 200) {
    fail(`line must be 1-200 characters, got ${text.length}`);
  }
  // Exactly one sentence: a single sentence-ending mark at the very end,
  // and no sentence-ending mark anywhere before it.
  if (!/[.!?]$/.test(text)) {
    fail("line must end with a sentence-ending mark (. ! ?)");
  }
  if (/[.!?][^.!?]*[.!?]/.test(text)) {
    fail("line must be a single sentence, found more than one");
  }
  const lower = text.toLowerCase();
  for (const word of REQUIRED_WORDS) {
    if (!lower.includes(word)) {
      fail(`line must mention "${word}"`);
    }
  }
}

function resolveOutDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && isAbsolute(fromEnv)) {
    return fromEnv;
  }
  return "/output";
}

const line = normalize(RAW_LINE);
checkLine(line);

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
