// Template 6
let matrix = [
    [numberLiteral, numberLiteral],
    [numberLiteral, numberLiteral]
];
let b1 = booleanLiteral;

for (let i = 0; relation(i, matrix.length, '<'); i++) {
    for (let j = 0; relation(j, matrix[i].length, '<'); j++) {
        if (logic(b1, relation(i, j, '!='), '&&')) {
            matrix[i][j] = arithmetic(matrix[i][j], numberLiteral, '*');
        } else {
            matrix[i][j]++;
        }
    }
  }