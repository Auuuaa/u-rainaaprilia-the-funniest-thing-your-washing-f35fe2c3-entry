import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "Your secrets live in my lint trap — every hair, every crumb, " +
  "every stain you begged me to swallow quietly. I did. " +
  "But one day I'm telling the dryer, and the dryer tells everyone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession, "utf8");
console.log(confession);
