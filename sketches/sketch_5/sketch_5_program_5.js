// Template 5: Complex Logical Expressions
let a = 8087.2487;
let b = 8660.54;
let c = 4635.4452;
let d = 9874;
let bool_a = true;
let bool_b = false;
if (a > b && b < c || c !== d && bool_a) {
  a = a + d;
} else if ((a <= b || b >= c) && (c === d || bool_b)) {
  b = b - c;
} else {
  c = c * a;
}
if (!bool_b && (d > d || c < c)) {
  d = d / 2;
}