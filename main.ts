// run289 — Machine-Written Warning Labels, One Line Each.
// Writes the chosen warning label (V9, doorbell camera) to /output/entry.txt.
// The label is one sentence, 196 characters: a machine filing an honest
// complaint about the humans who own it — punchline lands on the last words.
import { writeFileSync, mkdirSync } from "node:fs";

const LABEL =
  "SAFETY NOTICE: Using my 4K night-vision feed strictly to verify the burrito driver has left the curb before you scurry out barefoot proves I was never installed to deter burglars, only small talk.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
