// Template 1: Basic conditionals and arithmetic
let x = numberLiteral;
let y = numberLiteral;
let flag = booleanLiteral;

if (relation(numberReference, numberLiteral, >)) {
    x = arithmetic(numberReference, numberReference, *, +);
    flag = logic(booleanReference, booleanLiteral, &&, ||);
} else {
    y = arithmetic(numberLiteral, numberReference, -, /);
}

console.log(x, y, flag);