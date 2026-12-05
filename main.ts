import { mkdirSync, writeFileSync } from "node:fs";

// The excuse blurted out in the first second after wiping production:
// the backup was "safe" - on the very server just wiped, in a folder
// whose name was supposed to protect it. Panicked, spoken, self-contained.
const excuse =
  "Don't worry, the backup is safe - it's on the same server I just wiped, in a folder called 'DO_NOT_DELETE', so we're fine.";

if (excuse.length === 0 || excuse.length > 140) {
  throw new Error(`Excuse must be 1-140 characters, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
