import { readInput } from "../../utils.js";

const input = readInput();
const rows = input.split("\n");

console.log("\n================ Day 3 | Puzzle 2 ================");

const r = rows.length;
const c = rows[0].length;
console.log("# Columns: " + c + "; Rows: " + r);

const treeSymbol = "#";

const trees = new Set();
for (let i = 0; i < r; i++) {
  for (let j = 0; j < c; j++) {
    if (rows[i][j] == treeSymbol) {
      trees.add(i + "," + j);
    }
  }
}

let result = 0;
for (const treeA of trees) {
  const pointTreeA = treeA.split(",").map(Number);

  for (const treeB of trees) {
    if (treeA == treeB) {
      continue;
    }

    const pointTreeB = treeB.split(",").map(Number);

    // (dr, dc); sideBA[0] = dr, sideBA[1] = dc
    const sideBA = [
      pointTreeB[0] - pointTreeA[0],
      pointTreeB[1] - pointTreeA[1],
    ];

    // Rotate side 90º = (dc, -dr)
    const cornerC = [pointTreeA[0] + sideBA[1], pointTreeA[1] - sideBA[0]];
    const cornerD = [pointTreeB[0] + sideBA[1], pointTreeB[1] - sideBA[0]];

    if (
      trees.has(cornerC[0] + "," + cornerC[1]) &&
      trees.has(cornerD[0] + "," + cornerD[1])
    ) {
      result++;
    }
  }
}

console.log("Result:", result / 4);

console.log("==================================================\n");
