// Template 6
let matrix = [[7473.8435, 882], [246, 3359]];
let b1 = false;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    if (b1 && i != j) {
      matrix[i][j] = matrix[i][j] * 9869;
    } else {
      matrix[i][j]++;
    }
  }
}