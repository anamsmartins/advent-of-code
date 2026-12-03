import { readInput } from "../../utils.js";

const input = readInput();
const rows = input.split("\n");

console.log("\n================ Day 3 | Puzzle 1 ================");

const r = rows.length;
const c = rows[0].length;
console.log("# Columns: " + c + "; Rows: " + r);

const tree = "#";
let result = 0;
let edgeLength = Math.min(r, c); // max size of a square

console.log("Initial square size: " + edgeLength + "x" + edgeLength);

while (edgeLength > 0) {
  for (let i = 0; i < r - edgeLength; i++) {
    for (let j = 0; j < c - edgeLength; j++) {
      if (rows[i][j] == tree && isSquare(i, j)) {
        result++;
      }
    }
  }
  edgeLength -= 1;
}

function isSquare(i, j) {
  if (
    rows[i][j + edgeLength] == tree &&
    rows[i + edgeLength][j] == tree &&
    rows[i + edgeLength][j + edgeLength] == tree
  ) {
    /*console.log(
      "Position [" +
        i +
        "][" +
        j +
        "] contains a " +
        edgeLength +
        "x" +
        edgeLength +
        " square",
    );*/
    return true;
  }
  return false;
}

console.log("Result:", result);

console.log("==================================================\n");
