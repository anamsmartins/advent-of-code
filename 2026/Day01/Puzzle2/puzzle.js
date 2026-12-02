// Day 1 Puzzle 2
import { readInput } from "../../utils.js";
import { MaxPriorityQueue } from "@datastructures-js/priority-queue";

const input = readInput();
const rows = input.split("\n");

console.log("\n================ Day 1 | Puzzle 2 ================");

// Goal: find the three most common ids

// Calculate frequency
let frequency = {}; // HashMap
for (let row of rows) {
  if (row in frequency) {
    frequency[row]++;
  } else {
    frequency[row] = 1;
  }
}

// Get three most common
const topK = 3;
let maxHeap = new MaxPriorityQueue((item) => item.count);

for (const [value, count] of Object.entries(frequency)) {
  if (maxHeap.size() < topK) {
    maxHeap.enqueue({ value, count });
  } else {
    if (maxHeap.front().count > count) {
      maxHeap.dequeue();
      maxHeap.enqueue({ value, count });
    }
  }
}

console.log("Least common values: ", maxHeap.toArray());

let result = 1;
for (const item of maxHeap.toArray()) {
  result = result * item.value;
}

console.log("Result by multiplying: " + result);

console.log("==================================================\n");
