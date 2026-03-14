// experimental/users/sjiangyy/js-ob-test/template_06.js
// Closures, IIFE, destructuring, spread
const mod = function () {
  let base = 8461.3066;
  let flag = false;
  return function (x) {
    let [a, b, ...rest] = [x, 6623, 1368.4881, 6538];
    if (flag || a === b) {
      base = base / a;
    } else {
      base = base - b;
    }
    flag = !flag;
    return base;
  };
}();
let r1 = mod(1135);
let r2 = mod(9326.4522);
console.log(r1, r2);