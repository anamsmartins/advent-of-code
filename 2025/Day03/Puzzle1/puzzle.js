// Day 3 Puzzle 1
import { readInput } from "../../utils.js";

const input = readInput();
const rows = input.split("\n");

let totalMaxJolt = 0;

for (const row of rows) {
  const [battery_bank] = row.trim().split(/\s+/);
  const battery_bank_length = battery_bank.length;

  console.log("================================");
  console.log("Processing battery bank " + battery_bank);

  let maxJolt = 0;

  // Find max jolt
  for (let i = 0; i < battery_bank_length; i++) {
    for (let j = i + 1; j < battery_bank_length; j++) {
      let currentJolt = parseInt(battery_bank[i] + battery_bank[j]);
      if (currentJolt > maxJolt) {
        maxJolt = currentJolt;
      }
    }
  }

  totalMaxJolt += maxJolt;
  console.log("Max jolt for this bank: " + maxJolt);
}

console.log("Total max jolt: " + totalMaxJolt);
