// experimental/users/sjiangyy/js-ob-test/template_06.js
// Closures, IIFE, destructuring, spread
const mod = function () {
  let base = 7852;
  let flag = false;
  return function (x) {
    let [a, b, ...rest] = [x, 848, 9106, 288];
    if (flag && a === b) {
      base = base / a;
    } else {
      base = base * b;
    }
    flag = !flag;
    return base;
  };
}();
let r1 = mod(6403);
let r2 = mod(6920);
console.log(r1, r2);