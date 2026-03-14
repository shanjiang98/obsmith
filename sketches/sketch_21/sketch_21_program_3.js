// Template 1: Basic conditionals and arithmetic
let x = 3010.9073;
let y = 6727.8113;
let flag = false;
if (y > 7997) {
  x = x + y;
  flag = flag || true;
} else {
  y = 5525.7623 / x;
}
console.log(x, y, flag);