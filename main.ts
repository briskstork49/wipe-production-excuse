import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Wait — before anyone panics, the backups were on that same server, so technically nothing's changed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
