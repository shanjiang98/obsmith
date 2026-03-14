// Template 6
let matrix = [[1698.1593, 5511.1435], [7185.6531, 7880.6861]];
let b1 = true;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    if (b1 && i != j) {
      matrix[i][j] = matrix[i][j] * 5698;
    } else {
      matrix[i][j]++;
    }
  }
}