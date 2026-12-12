// $10 contest, honest restart popup <=199. Old line 3382/3590: patient-friend personification + 47 days/12 clicks read as generic nag diary. New angle required: self-referential honesty.
// v2/new line chosen by pairwise elimination over 7 candidates;
// see ../candidates-v2.md for candidates and elimination reasons.
// Winning pattern: specific scene + numbers, ending twist, title = the line.
// Parent review: the popup commits the exact crime it claims to fix,
// and the trailing fragment "Mid-presentation" is the timing twist.
// No numbers needed here; the self-reference is the specific scene.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 199;
const line =
  "Restart required: this update fixes the bug where I restart mid-presentation — sorry, installing that fix requires a restart. Mid-presentation.";
if (line.length > LIMIT) throw new Error("entry too long: " + line.length);

// Write the single line exactly as the popup would show it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
