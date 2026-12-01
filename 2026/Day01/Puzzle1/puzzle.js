// Day 1 Puzzle 1
import { readInput } from "../../utils.js";
import { MinPriorityQueue } from "@datastructures-js/priority-queue";

const input = readInput();
const rows = input.split("\n");

console.log("\n================ Day 1 | Puzzle 1 ================");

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
let minHeap = new MinPriorityQueue((item) => item.count);

for (const [value, count] of Object.entries(frequency)) {
  if (minHeap.size() < topK) {
    minHeap.enqueue({ value, count });
  } else {
    if (minHeap.front().count < count) {
      minHeap.dequeue();
      minHeap.enqueue({ value, count });
    }
  }
}

console.log("Most common values: " + minHeap.toArray());

let result = 1;
for (const item of minHeap.toArray()) {
  result = result * item.value;
}

console.log("Result by multiplying: " + result);

console.log("==================================================\n");
