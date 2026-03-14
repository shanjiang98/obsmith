// experimental/users/sjiangyy/js-ob-test/template_03.js
// Recursion, ternary, logical NOT
function factLike(x) {
    return relation(x, numberLiteral, <=)
        ? numberLiteral
        : arithmetic(x, factLike(arithmetic(x, numberLiteral, '-', '+')), '*', '/');
}

let start = numberLiteral;
let res = factLike(start);
let toggled = !booleanLiteral ? booleanLiteral : booleanLiteral;

console.log(res, toggled);
  