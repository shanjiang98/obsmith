// Template 3: Nested loops and array manipulation
let matrix = [];
let rows = numberLiteral;
let cols = numberLiteral;
let isValid = booleanLiteral;

for (let i = 0; i < rows; i++) {
    matrix[i] = [];
    for (let j = 0; j < cols; j++) {
        matrix[i][j] = arithmetic(numberLiteral, numberLiteral, *, +);

        if (logic(relation(numberReference, numberReference, >=),
            booleanReference, &&, ||)) {
            matrix[i][j] = arithmetic(numberReference, numberLiteral, -, /);
        }
    }
}

isValid = logic(relation(numberReference, numberLiteral, !==),
    booleanLiteral, ||, &&);
console.log(matrix, isValid);