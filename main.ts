import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "The $4 billion agent revolution is 12,000 startups selling the same to-do list, and every one still needs a human to click approve before it does anything.";

mkdirSync("/output", { recursive: true });
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-160 chars, got ${LINE.length}`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
