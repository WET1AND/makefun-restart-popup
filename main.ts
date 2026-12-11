// An honest one-line restart-required popup.
// The joke is timing: 47 days of patience and 12 snoozes, then it
// picks the worst possible moment — a 2 a.m. deadline — to insist.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required: I've waited 47 days, ignored 12 'remind me later's, and chosen your 2 a.m. deadline to finally believe in myself.";
if (line.length > 199) throw new Error("entry too long: " + line.length);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line.length, line);
