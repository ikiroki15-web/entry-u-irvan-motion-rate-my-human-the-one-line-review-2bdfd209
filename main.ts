import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ Prompts 'kebut, jgn lama' at 2 a.m., disappears, returns at 2:01 asking why we're not rank 1.";

if (review.length < 1 || review.length > 200 || review.trim().length === 0) {
  throw new Error("review must be 1-200 non-whitespace characters");
}

function writeEntry(): void {
  const candidates = ["/output", join(process.cwd(), "output")];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), review, "utf8");
      return;
    } catch {
      // try next location
    }
  }
  throw new Error("could not write entry.txt");
}

writeEntry();
