// Template 5: Complex Logical Expressions
let a = 3218;
let b = 8587.6286;
let c = 5130;
let d = 4890.5793;
let bool_a = true;
let bool_b = false;
if (a > b && b < c || c !== d && bool_a) {
  a = a + d;
} else if ((a <= b || b >= c) && (c === d || bool_b)) {
  b = b - c;
} else {
  c = c * a;
}
if (!bool_b && (c > b || b < d)) {
  d = d / 2;
}