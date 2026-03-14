// experimental/users/sjiangyy/js-ob-test/template_06.js
// Closures, IIFE, destructuring, spread
const mod = function () {
  let base = 4561.5174;
  let flag = true;
  return function (x) {
    let [a, b, ...rest] = [x, 1332, 4689, 5119.1342];
    if (flag || a === b) {
      base = base + a;
    } else {
      base = base - b;
    }
    flag = !flag;
    return base;
  };
}();
let r1 = mod(3560);
let r2 = mod(4438);
console.log(r1, r2);