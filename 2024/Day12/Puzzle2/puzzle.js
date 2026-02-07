import {
  readInput,
  getInputMatrix,
  moveDirectionInMatrix,
  overflowedMatrixBoundary,
  isPossibleDirectionInMatrix,
  getArrayIndexInArray,
  reachedMatrixBorder,
} from "../../utils.js";

var input = readInput();
var garden = getInputMatrix(input);
var nRows = garden.length;
var nColumns = garden[0].length;

const visited = new Set();
var directions = ["up", "down", "right", "left"];

function depthFirstSearch(x, y, plantType, matrix, directions, visited) {
  var area = 0;
  var faces = 0;

  var stack = [[x, y]];
  var stackDirections = [[]];

  while (stack.length > 0) {
    var position = stack.pop();
    var prevCountedDirections = stackDirections.pop();
    var currentCountedDirections = [];
    var nPositionsAdded = 0;
    var newX = position[0];
    var newY = position[1];

    var newKey = newX + "," + newY;
    if (visited.has(newKey)) {
      continue;
    }

    visited.add(newKey);
    area++;

    // console.log("Prev directions: " + prevCountedDirections);

    for (let direction of directions) {
      var nextPosition = moveDirectionInMatrix(position, direction);

      if (
        overflowedMatrixBoundary(nextPosition, nRows, nColumns) ||
        matrix[nextPosition[0]][nextPosition[1]] != plantType
      ) {
        currentCountedDirections.push(direction);
        if (position[0] == 0 && position[1] == 0) {
          faces++;
        } else if (!prevCountedDirections.includes(direction)) {
          console.log("Adding 1 face; prev didn't include " + direction);
          faces++;
        }
      } else {
        newKey = nextPosition[0] + "," + nextPosition[1];
        if (!visited.has(newKey)) {
          var existingPositionIndex = getArrayIndexInArray(stack, nextPosition);
          if (existingPositionIndex == -1) {
            stack.push(nextPosition);
            nPositionsAdded++;
          } else {
            stackDirections[existingPositionIndex].push(
              ...currentCountedDirections
            );
          }

          var nTopIndex = 1;
          var topPosition = [nextPosition[0] - nTopIndex, nextPosition[1]];
          if (topPosition[0] < 0) {
            continue;
          }

          console.log(
            "ENTERING IN WHILE; " +
              topPosition +
              "; first condition: " +
              topPosition[0] >
              0 + "; second: " + matrix[topPosition[0]][topPosition[1]]
          );

          while (
            topPosition[0] > 0 &&
            matrix[topPosition[0]][topPosition[1]] == plantType
          ) {
            console.log(topPosition);
            var existingTopPositionIndex = getArrayIndexInArray(
              stack,
              topPosition
            );

            if (existingTopPositionIndex != -1) {
              console.log("adding prev directions");
              stackDirections[stackDirections.length - 1].push(
                ...stackDirections[existingTopPositionIndex]
              );
              console.log(stackDirections[stackDirections.length - 1]);
              break;
            }

            nTopIndex++;
            topPosition = [nextPosition[0] - nTopIndex, nextPosition[1]];
          }
        }
      }
    }

    console.log(
      "Current directions: " +
        currentCountedDirections +
        "; positions added: " +
        nPositionsAdded
    );

    for (var n = 0; n < nPositionsAdded; n++) {
      stackDirections.push(currentCountedDirections);
    }

    console.log(stack);
    console.log(stackDirections);
  }

  return { area: area, faces: faces };
}

var totalPrice = 0;
for (var i = 0; i < nRows; i++) {
  for (var j = 0; j < nColumns; j++) {
    var newKey = i + "," + j;
    if (!visited.has(newKey)) {
      var plantType = garden[i][j];
      var { area, faces } = depthFirstSearch(
        i,
        j,
        plantType,
        garden,
        directions,
        visited
      );
      console.log(
        "Plant Type: " + plantType + "; Area: " + area + " * faces: " + faces
      );
      totalPrice += area * faces;
    }
  }
}

console.log(totalPrice);
