import * as fs from "node:fs";
import * as path from "node:path";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

const opening =
  "Your secrets live in my lint trap \u2014 every hair, every crumb,";
const middle =
  "every stain you begged me to swallow quietly. I did.";
const closing =
  "But one day I'm telling the dryer, and the dryer tells everyone.";

const parts = [opening, middle, closing];
const machineLine = parts.join(" ");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.writeFileSync(outFile, machineLine, { encoding: "utf8" });

// Print the confession so the run log shows exactly what was saved.
console.log(machineLine);
