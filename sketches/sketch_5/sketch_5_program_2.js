// Template 5: Complex Logical Expressions
let a = 9656;
let b = 7141;
let c = 399;
let d = 4702.9637;
let bool_a = true;
let bool_b = false;
if (a > b && b < c || c !== d && bool_a) {
  a = a + d;
} else if ((a <= b || b >= c) && (c === d || bool_b)) {
  b = b - c;
} else {
  c = c * a;
}
if (!bool_a && (a > a || c < d)) {
  d = d / 2;
}