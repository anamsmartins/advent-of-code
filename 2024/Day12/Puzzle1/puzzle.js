import {
  readInput,
  getInputMatrix,
  isPossibleDirectionInMatrix,
  moveDirectionInMatrix,
} from "../../utils.js";

var input = readInput();
var garden = getInputMatrix(input);

var nRows = garden.length;
var nColumns = garden[0].length;

var regions = new Map();
var regionId = 0;

var directions = ["up", "down", "right", "left"];

// Use a Set to track visited positions
const visited = new Set();

function positionKey(position) {
  // Convert position [row, col] into a unique string key "row,col"
  return `${position[0]},${position[1]}`;
}

function horizontalSidesVisited(position, garden, visited, plantType) {
  if (
    !isPossibleDirectionInMatrix(position, "left", garden) ||
    !isPossibleDirectionInMatrix(position, "right", garden)
  ) {
    return false;
  }
  return (
    visited.has(positionKey([position[0], position[1] - 1])) &&
    garden[position[0]][position[1] - 1] == plantType &&
    visited.has(positionKey([position[0], position[1] + 1])) &&
    garden[position[0]][position[1] + 1] == plantType
  );
}

function verticalSidesVisited(position, garden, visited, plantType) {
  if (
    !isPossibleDirectionInMatrix(position, "up", garden) ||
    !isPossibleDirectionInMatrix(position, "down", garden)
  ) {
    return false;
  }
  return (
    visited.has(positionKey([position[0] - 1, position[1]])) &&
    garden[position[0] - 1][position[1]] == plantType &&
    visited.has(positionKey([position[0] + 1, position[1]])) &&
    garden[position[0] + 1][position[1]] == plantType
  );
}

function anyCornerSidesVisited(position, garden, visited, plantType) {
  // left corners: left + down || left + up
  if (isPossibleDirectionInMatrix(position, "left", garden)) {
    if (isPossibleDirectionInMatrix(position, "down", garden)) {
      if (
        visited.has(positionKey([position[0], position[1] - 1])) &&
        garden[position[0]][position[1] - 1] == plantType &&
        visited.has(positionKey([position[0] + 1, position[1]])) &&
        garden[position[0] + 1][position[1]] == plantType
      ) {
        return true;
      }
    }

    if (isPossibleDirectionInMatrix(position, "up", garden)) {
      if (
        visited.has(positionKey([position[0], position[1] - 1])) &&
        garden[position[0]][position[1] - 1] == plantType &&
        visited.has(positionKey([position[0] - 1, position[1]])) &&
        garden[position[0] - 1][position[1]] == plantType
      ) {
        return true;
      }
    }
  }

  if (isPossibleDirectionInMatrix(position, "right", garden)) {
    if (isPossibleDirectionInMatrix(position, "down", garden)) {
      if (
        visited.has(positionKey([position[0], position[1] + 1])) &&
        garden[position[0]][position[1] + 1] == plantType &&
        visited.has(positionKey([position[0] + 1, position[1]])) &&
        garden[position[0] + 1][position[1]] == plantType
      ) {
        return true;
      }
    }

    if (isPossibleDirectionInMatrix(position, "up", garden)) {
      if (
        visited.has(positionKey([position[0], position[1] + 1])) &&
        garden[position[0]][position[1] + 1] == plantType &&
        visited.has(positionKey([position[0] - 1, position[1]])) &&
        garden[position[0] - 1][position[1]] == plantType
      ) {
        return true;
      }
    }
  }

  return false;
}

function moveRecursive(
  position,
  directions,
  garden,
  plantType,
  regions,
  regionId,
  visited
) {
  const key = positionKey(position);

  // Mark the current position as visited
  visited.add(key);

  for (let direction of directions) {
    if (isPossibleDirectionInMatrix(position, direction, garden)) {
      var nextPosition = moveDirectionInMatrix(position, direction);
      const nextKey = positionKey(nextPosition);

      // If already visited, return
      if (visited.has(nextKey)) {
        continue;
      }

      if (garden[nextPosition[0]][nextPosition[1]] != plantType) {
        continue;
      }

      var region = regions.get(regionId);
      region.positions.push(nextPosition);
      if (
        horizontalSidesVisited(nextPosition, garden, visited, plantType) &&
        isPossibleDirectionInMatrix(nextPosition, "up", garden) &&
        garden[nextPosition[0] - 1][nextPosition[1]] == plantType
      ) {
        if (regionId == 1) {
          console.log("Removing 2 in nextposition: " + nextPosition);
        }
        console.log("Removing 2 in nextposition: " + nextPosition);
        region.perimeter -= 2;
      }

      if (
        verticalSidesVisited(nextPosition, garden, visited, plantType) &&
        garden[nextPosition[0]][nextPosition[1]] == plantType
      ) {
        if (regionId == 1) {
          console.log("Removing 2 in nextposition: " + nextPosition);
        }
        region.perimeter -= 2;
      }

      if (
        !horizontalSidesVisited(nextPosition, garden, visited, plantType) &&
        !anyCornerSidesVisited(nextPosition, garden, visited, plantType)
      ) {
        if (regionId == 1) {
          console.log(
            "Adding 2 to the perimeter: " +
              region.perimeter +
              " in position " +
              nextPosition
          );
        }
        region.perimeter += 2;
      }
      regions.set(regionId, region);

      // Recursive call
      moveRecursive(
        nextPosition,
        directions,
        garden,
        plantType,
        regions,
        regionId,
        visited
      );
    }
  }
}

for (var i = 0; i < nRows; i++) {
  for (var j = 0; j < nColumns; j++) {
    var position = [i, j];
    const key = positionKey(position);
    var plantType = garden[i][j];

    // If already visited, skip this position
    if (visited.has(key)) {
      continue;
    }

    // Initialize a new region
    regions.set(regionId, { positions: [position], perimeter: 4 });

    // Start recursive exploration
    moveRecursive(
      position,
      directions,
      garden,
      plantType,
      regions,
      regionId,
      visited
    );

    // Increment region ID for the next region
    console.log(regions.get(regionId).positions);
    console.log(
      "i: " +
        i +
        "; j: " +
        j +
        "; Perimeter: " +
        regions.get(regionId).perimeter
    );
    regionId++;
  }
}

var totalPrice = 0;
for (let [_, values] of regions) {
  // console.log(values.positions.length + " * " + values.perimeter);
  totalPrice += values.positions.length * values.perimeter;
}
console.log(totalPrice);
