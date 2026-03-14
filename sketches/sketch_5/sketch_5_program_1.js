// Template 5: Complex Logical Expressions
let a = 3898;
let b = 4167;
let c = 8145.0359;
let d = 3675.8295;
let bool_a = true;
let bool_b = false;
if (a > b && b < c || c !== d && bool_a) {
  a = a + d;
} else if ((a <= b || b >= c) && (c === d || bool_b)) {
  b = b - c;
} else {
  c = c * a;
}
if (!bool_b && (d > b || a < b)) {
  d = d / 2;
}