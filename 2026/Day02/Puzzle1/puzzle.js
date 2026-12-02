// Day 2 Puzzle 1
import { readInput } from "../../utils.js";

const input = readInput();

console.log("\n================ Day 2 | Puzzle 1 ================");

const instructions = input.split("");

const pattern = ["r", "o", "y", "g", "b", "v"];
console.log("Puzzle pattern:", pattern);

let distance = 0;
let waypoint = "r";

for (let i = 0; i < instructions.length; i++) {
  const instruction = instructions[i];

  //console.log("Current distance: ", distance);
  //console.log("Going from " + waypoint + " to " + instruction);

  if (instruction == waypoint) {
    distance += pattern.length;
  } else {
    const instructionIdx = pattern.indexOf(instruction);
    let waypointIdx = pattern.indexOf(waypoint);

    if (instructionIdx < waypointIdx) {
      distance += pattern.length - waypointIdx; //Add rest of the loop
      waypointIdx = 0;
    }

    distance += instructionIdx - waypointIdx;
  }

  waypoint = instruction;
}

console.log("Result:", distance);

console.log("==================================================\n");
