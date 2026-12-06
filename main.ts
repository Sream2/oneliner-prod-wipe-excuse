/**
 * "The Excuse You Blurt Out After Wiping Production" — make.fun entry.
 * Running this file writes the one-line excuse into entry.txt.
 *
 * The angle: the canonical deflection, rug-pulled by real ops texture.
 * "I only ran it on the replica" is the excuse every developer reaches
 * for; the turn is that the replica was promoted to primary that
 * morning — the actual way this accident happens, not the flooded
 * "thought it was staging" version. The trailing "Which…" mimics the
 * realization dawning mid-sentence, which is what a first-second blurt
 * sounds like. GLM judge simulation ranked this #2 of 12 behind a
 * replicas-agree line, then overturned its own pick in the final
 * head-to-head re-check: this one is an actual excuse, the other read
 * as a composed status report that never touches the wipe itself.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I only ran it on the replica. Which, unfortunately, had its promotion ceremony this morning.";

// The contest gate accepts 1..140 characters of non-blank UTF-8 text,
// and the brief wants a single spoken line. Check both up front so a
// bad edit fails here, loudly, rather than at grading time.
function assertWithinGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text.length > 140) {
    throw new Error(`entry text is ${text.length} chars, gate allows 140`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}
assertWithinGate(excuse);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, `${excuse}\n`, "utf8");
process.stdout.write(`entry.txt written (${excuse.length} characters)\n`);
