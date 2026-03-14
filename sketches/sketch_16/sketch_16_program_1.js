// experimental/users/sjiangyy/js-ob-test/template_06.js
// Closures, IIFE, destructuring, spread
const mod = function () {
  let base = 3930;
  let flag = true;
  return function (x) {
    let [a, b, ...rest] = [x, 697.589, 1788.9708, 5253.2213];
    if (flag || a === b) {
      base = base + a;
    } else {
      base = base - b;
    }
    flag = !flag;
    return base;
  };
}();
let r1 = mod(4015);
let r2 = mod(347.5808);
console.log(r1, r2);