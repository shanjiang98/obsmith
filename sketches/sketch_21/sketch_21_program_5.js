// Template 1: Basic conditionals and arithmetic
let x = 7355;
let y = 2930;
let flag = true;
if (y > 185.7961) {
  x = y * x;
  flag = flag || false;
} else {
  y = 2700 / y;
}
console.log(x, y, flag);