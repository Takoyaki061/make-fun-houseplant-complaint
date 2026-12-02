// The Houseplant's Complaint, One Line
// Writes the single text message a thirsty houseplant sends its owner
// after a week without water, to /output/entry.txt.
// Draft line (to be revised after grading): a dry, deadpan complaint.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You dusted the fake ficus on Sunday, so I've decided to retain counsel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
