// Template 6
let matrix = [[9949.6142, 9427], [6794, 3328]];
let b1 = true;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    if (b1 && i != j) {
      matrix[i][j] = matrix[i][j] * 3229.1276;
    } else {
      matrix[i][j]++;
    }
  }
}