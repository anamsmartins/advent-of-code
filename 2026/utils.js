import { readFileSync } from "fs";

// === Input function ===
const inputPath = "input.txt";
export function readInput() {
  return readFileSync(inputPath, "utf8");
}

// === Array functions ===
