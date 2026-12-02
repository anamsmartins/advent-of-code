// Day 2 Puzzle 2
import { readInput } from "../../utils.js";

const input = readInput();

console.log("\n================ Day 2 | Puzzle 2 ================");

const instructions = input.split("");

const pattern = ["r", "o", "y", "g", "b", "v"];
console.log("Puzzle pattern:", pattern);

// Adapted from Puzzle 1
function findMaxDistance(waypoint, waypointIdx) {
  let maxDistance = 0;
  let maxIdx = 0;
  for (let i = 0; i < instructions.length; i++) {
    const instruction = instructions[i];

    if (instruction == waypoint) {
      return [i, pattern.length];
    } else {
      const instructionIdx = pattern.indexOf(instruction);
      waypointIdx = pattern.indexOf(waypoint);
      let distance = 0;

      if (instructionIdx < waypointIdx) {
        distance = pattern.length - waypointIdx; //Add rest of the loop
        waypointIdx = 0;
      }

      distance += instructionIdx - waypointIdx;

      if (distance > maxDistance) {
        maxDistance = distance;
        maxIdx = i;
      }
    }
  }

  return [maxIdx, maxDistance];
}

let waypoint = "r";
let waypointIdx = 0;
let result = 0;

while (instructions.length > 0) {
  let [idx, maxDistance] = findMaxDistance(waypoint, waypointIdx);

  let newWaypoint = instructions.splice(idx, 1)[0];
  result += maxDistance;

  /*console.log(
    "Previous waypoint: " +
      waypoint +
      "; New waypoint: " +
      newWaypoint +
      "; Adding distance of: " +
      maxDistance,
  );*/

  if (newWaypoint != waypoint) {
    waypoint = newWaypoint;
    waypointIdx = pattern.indexOf(waypoint);
  }
}

console.log("Result:", result);

console.log("==================================================\n");
