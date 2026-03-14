// Template 1: Basic conditionals and arithmetic
let x = 5675;
let y = 7686.8389;
let flag = true;
if (x > 8200) {
  x = x + y;
  flag = flag || false;
} else {
  y = 9000.9716 - x;
}
console.log(x, y, flag);