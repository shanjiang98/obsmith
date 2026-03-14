// Template 5: Complex Logical Expressions
let a = numberLiteral;
let b = numberLiteral;
let c = numberLiteral;
let d = numberLiteral;

let bool_a = booleanLiteral;
let bool_b = booleanLiteral;

if ((a > b && b < c) || (c !== d && bool_a)) {
  a = a + d;
} else if ((a <= b || b >= c) && (c === d || bool_b)) {
  b = b - c;
} else {
  c = c * a;
}

if (!booleanReference && (numberReference > numberReference || numberReference < numberReference)) {
    d = d / 2;
}
