import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Please accept my resignation; your lap is now a laptop stand, and I was not consulted on the merger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
