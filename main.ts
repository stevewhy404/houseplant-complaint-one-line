import { mkdirSync, writeFileSync } from "node:fs";

// The Houseplant's Complaint, One Line — entry program.
// Writes the plant's single text message to /output/entry.txt.
const line =
  "You call it resilience. I call it seven days of drinking dust.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
