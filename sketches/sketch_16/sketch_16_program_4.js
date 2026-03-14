// experimental/users/sjiangyy/js-ob-test/template_06.js
// Closures, IIFE, destructuring, spread
const mod = function () {
  let base = 6379;
  let flag = false;
  return function (x) {
    let [a, b, ...rest] = [x, 2708, 596, 6845.1482];
    if (flag && a === b) {
      base = base / a;
    } else {
      base = base - b;
    }
    flag = !flag;
    return base;
  };
}();
let r1 = mod(7134);
let r2 = mod(4836.7052);
console.log(r1, r2);