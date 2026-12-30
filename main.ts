import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((file) => file.endsWith(".in"));
const lines = readFileSync(inputDir + "/" + name, "utf8").split("\n");
const swapped = lines.map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
});
writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", swapped.join("\n"));
