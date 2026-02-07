import {
  readInput,
  getInputMatrix,
  findAllPositionsInMatrix,
  isPossibleDirectionInMatrix,
  moveDirectionInMatrix,
} from "../../utils.js";

var input = readInput();

var topographicMap = getInputMatrix(input, true);
var trailheads = findAllPositionsInMatrix(topographicMap, 0);

// Initialize trailheadScores map
var trailheadScores = new Map();
trailheads.forEach((trailhead) => {
  trailheadScores.set(trailhead, { positions: [], rating: 0 });
});

var possibleDirections = ["left", "right", "up", "down"];

function moveRecursively(
  trailhead,
  currentPosition,
  currentValue,
  direction,
  trailheadScores,
  topographicMap
) {
  if (
    !isPossibleDirectionInMatrix(currentPosition, direction, topographicMap)
  ) {
    return;
  }

  var newPosition = moveDirectionInMatrix(currentPosition, direction);

  var newValue = topographicMap[newPosition[0]][newPosition[1]];

  if (newValue != currentValue + 1) {
    return;
  }

  if (newValue == 9) {
    trailheadScores.get(trailhead).rating++;
    if (
      !trailheadScores
        .get(trailhead)
        .positions.some((arr) =>
          arr.every((position, index) => position === newPosition[index])
        )
    ) {
      trailheadScores.get(trailhead).positions.push(newPosition);
      return;
    }
  }

  for (let direction of possibleDirections) {
    moveRecursively(
      trailhead,
      newPosition,
      newValue,
      direction,
      trailheadScores,
      topographicMap
    );
  }
}

trailheads.forEach((trailhead) => {
  for (let direction of possibleDirections) {
    moveRecursively(
      trailhead,
      trailhead,
      0,
      direction,
      trailheadScores,
      topographicMap
    );
  }
});

console.log(trailheadScores);

var ratings = 0;
for (let finishPositions of trailheadScores.values()) {
  ratings += finishPositions.rating;
}

console.log(ratings);
