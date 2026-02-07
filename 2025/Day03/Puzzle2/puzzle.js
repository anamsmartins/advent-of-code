// Day 3 Puzzle 2
import { readInput } from "../../utils.js";

const input = readInput();
const rows = input.split("\n");

const numberOfActiveBatteries = 2;
let totalMaxJolt = 0;

for (const row of rows) {
  const [battery_bank] = row.trim().split(/\s+/);
  const battery_bank_length = battery_bank.length;

  console.log("================================");
  console.log("Processing battery bank " + battery_bank);

  let maxJolt = 0;

  // Find max jolt of size of numberOfActiveBatteries
  for (let i = 0; i < battery_bank_length - numberOfActiveBatteries; i++) {
    let currentJolt = parseInt(battery_bank[i]);

    // Iterate to build jolt with numberOfActiveBatteries
    for (let k = 1; k < numberOfActiveBatteries; k++) {
      // Find next battery to add
      for (let j = i + 1; j < battery_bank_length; j++) {
        currentJolt = parseInt(currentJolt.toString() + battery_bank[j]);
      }
    }
    if (currentJolt > maxJolt) {
      maxJolt = currentJolt;
    }
  }

  /*for (let i = 0; i < battery_bank_length; i++) {
    for (let j = i + 1; j < battery_bank_length; j++) {
      let currentJolt = parseInt(battery_bank[i] + battery_bank[j]);
      if (currentJolt > maxJolt) {
        maxJolt = currentJolt;
      }
    }
  }*/

  totalMaxJolt += maxJolt;
  console.log("Max jolt for this bank: " + maxJolt);
}

console.log("Total max jolt: " + totalMaxJolt);
