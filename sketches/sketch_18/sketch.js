// experimental/users/sjiangyy/js-ob-test/template_08.js
// Generators, for..of over generator, yield*
function* range(start, end, step) {
    let cur = start;
    while (relation(cur, end, <=)) {
        yield cur;
        cur = arithmetic(cur, step, +, -);
    }
}

function* wrapper() {
    yield* range(numberLiteral, numberLiteral, numberLiteral);
}

let sum = numberLiteral;
for (const n of wrapper()) {
    sum = arithmetic(sum, n, +, ^);
}
console.log(sum);
  