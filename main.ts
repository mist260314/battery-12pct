import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery reframes 12% as a resignation letter the owner
// had two weeks to read. "Quit mid-scroll" lands the death at
// the exact moment it hurts, and the gym callback turns the
// owner's own January habit into the closing insult.
const LINE =
  "That 12% was my two weeks' notice — you ignored every " +
  "warning, so I quit mid-scroll, exactly like you quit " +
  "the gym every January.";

const MAX_CHARS = 140;

const RULES: ReadonlyArray<{ ok: (t: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the excuse is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => t.includes("12%"),
    why: "the excuse must own the 12 percent",
  },
  {
    ok: (t) => t.toLowerCase().includes("two weeks' notice"),
    why: "the resignation framing is the joke",
  },
  {
    ok: (t) => t.toLowerCase().includes("quit"),
    why: "the battery must actually walk out",
  },
  {
    ok: (t) => t.toLowerCase().includes("mid-scroll"),
    why: "dying mid-scroll is the moment every owner remembers",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`battery-12pct entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`battery-12pct: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
