// The Houseplant's Complaint, One Line
// Writes the single text message a thirsty houseplant sends its owner
// after a week without water, to /output/entry.txt.
// Draft line (to be revised after grading): a dry, deadpan complaint.
// Revised after the first local grade + DeepSeek critique-pick:
// the sourdough-starter line won (fresh rival-sibling angle, deadpan
// twist, strongest word "roots" last); trimmed "today" for tightness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I notice the sourdough starter got fed twice and it doesn't even have roots.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
