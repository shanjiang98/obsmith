// Template 6
let matrix = [[4599, 4517.2166], [3102, 8692]];
let b1 = true;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    if (b1 && i != j) {
      matrix[i][j] = matrix[i][j] * 2944.7896;
    } else {
      matrix[i][j]++;
    }
  }
}