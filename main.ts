import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Wait — before anyone panics, the backups were on that same server, so technically nothing's changed.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
