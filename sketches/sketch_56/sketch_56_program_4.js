// Template 6
let matrix = [[7504, 9417], [4890, 4454.0866]];
let b1 = true;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    if (b1 && i != j) {
      matrix[i][j] = matrix[i][j] * 3085.1039;
    } else {
      matrix[i][j]++;
    }
  }
}