// Template 5: Complex Logical Expressions
let a = 9468.6672;
let b = 990;
let c = 7201;
let d = 8605.3654;
let bool_a = true;
let bool_b = false;
if (a > b && b < c || c !== d && bool_a) {
  a = a + d;
} else if ((a <= b || b >= c) && (c === d || bool_b)) {
  b = b - c;
} else {
  c = c * a;
}
if (!bool_a && (d > c || a < a)) {
  d = d / 2;
}