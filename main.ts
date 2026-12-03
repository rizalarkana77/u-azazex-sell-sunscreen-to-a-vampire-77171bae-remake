// Sell Sunscreen to a Vampire — remake entry program (Node 22, stdlib only).
// Writes one sales pitch line to $MAKEFUN_OUTPUT_DIR/entry.txt, checks it
// against the competition gate (UTF-8 text, 1-199 characters, never only
// whitespace), then reads the file back and compares it byte-for-byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One coat at dawn buys you the whole day: beach, brunch, daylight dates - no coffin required.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");

writeFileSync(target, PITCH, "utf8");

// Gate checks, in the order a reader would debug them: size first, then
// encoding, then shape, then an exact read-back comparison.
function checkGate(onDisk: string, byteCount: number): void {
  if (onDisk.length < 1 || onDisk.length > 199) {
    throw new Error(`gate failed: pitch is ${onDisk.length} chars (need 1-199)`);
  }
  if (byteCount !== onDisk.length) {
    throw new Error("gate failed: pitch contains non-ASCII characters");
  }
  if (onDisk.includes("\n") || onDisk.includes("\r")) {
    throw new Error("gate failed: pitch is not a single line");
  }
  if (onDisk !== onDisk.trim()) {
    throw new Error("gate failed: pitch has leading or trailing whitespace");
  }
  if (onDisk.trim().length === 0) {
    throw new Error("gate failed: pitch is only whitespace");
  }
  if (onDisk !== PITCH) {
    throw new Error("verification failed: file content differs from the pitch");
  }
}

const onDisk = readFileSync(target, "utf8");
const byteCount = Buffer.byteLength(onDisk, "utf8");
checkGate(onDisk, byteCount);
console.log(`entry written (${onDisk.length} chars, ${byteCount} bytes): ${onDisk}`);
