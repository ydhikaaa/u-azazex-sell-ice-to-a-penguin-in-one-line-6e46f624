// Sell Ice to a Penguin in One Line — make.fun entry (program/v1).
// Writes one pitch line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1-199 characters, not whitespace-only. Deterministic.

const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "Same water as yours? Sure — and bottled water is 'the same water' too, yet humans pay for the bottle. Mine comes cubed, counted, gift-wrapped. Melted? Your refill puddle is half price.";

function main() {
  if (typeof LINE !== "string" || LINE.length < 1 || LINE.length > 199) {
    console.error("entry line outside the 1-199 character gate");
    process.exit(1);
  }
  if (LINE.trim().length === 0) {
    console.error("entry line is whitespace-only");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, LINE, "utf8");
  // Read back and verify: what is on disk must be the line, byte for byte.
  const back = fs.readFileSync(outFile, "utf8");
  if (back !== LINE) {
    console.error("read-back mismatch: written file differs from the entry line");
    process.exit(1);
  }
}

main();
