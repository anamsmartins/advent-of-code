import {
  readInput,
  getInputMatrix,
  moveDirectionInMatrix,
  overflowedMatrixBoundary,
} from "../../utils.js";

var input = readInput();
var garden = getInputMatrix(input);
var nRows = garden.length;
var nColumns = garden[0].length;

const visited = new Set();
var directions = ["up", "down", "right", "left"];

function depthFirstSearch(x, y, plantType, matrix, directions, visited) {
  var area = 0;
  var perimeter = 0;

  var stack = [[x, y]];

  while (stack.length > 0) {
    var position = stack.pop();
    var newX = position[0];
    var newY = position[1];

    var newKey = newX + "," + newY;
    if (visited.has(newKey)) {
      continue;
    }

    visited.add(newKey);
    area++;

    for (let direction of directions) {
      var nextPosition = moveDirectionInMatrix(position, direction);

      // Corner of matrix
      if (
        overflowedMatrixBoundary(nextPosition, nRows, nColumns) ||
        matrix[nextPosition[0]][nextPosition[1]] != plantType
      ) {
        perimeter++;
      } else {
        newKey = nextPosition[0] + "," + nextPosition[1];
        if (!visited.has(newKey)) {
          stack.push(nextPosition);
        }
      }
    }
  }

  return { area: area, perimeter: perimeter };
}

var totalPrice = 0;
for (var i = 0; i < nRows; i++) {
  for (var j = 0; j < nColumns; j++) {
    var newKey = i + "," + j;
    if (!visited.has(newKey)) {
      var plantType = garden[i][j];
      var { area, perimeter } = depthFirstSearch(
        i,
        j,
        plantType,
        garden,
        directions,
        visited
      );
      console.log(
        "Plant Type: " +
          plantType +
          "; Area: " +
          area +
          " * Perimeter: " +
          perimeter
      );
      totalPrice += area * perimeter;
    }
  }
}

console.log(totalPrice);
