// One-Line Language Roast — writes a single roast line to /output/entry.txt.
// The roast targets Rust: its borrow checker is famously strict, so the joke
// is that the programmer ends up apologising to the compiler in advance.
// One line, well under the 160-character cap, with the punch packed into
// the ending — no setup padding, no second sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "Rust's borrow checker rejected my code so often that I now apologise to the compiler before I even press save.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast + "\n", "utf8");
console.log(`Wrote ${roast.length} characters to /output/entry.txt`);
