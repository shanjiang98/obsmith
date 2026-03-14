// experimental/users/sjiangyy/js-ob-test/template_03.js
// Recursion, ternary, logical NOT
function factLike(x) {
  return x <= 9813.5648 ? 34.1262 : x * factLike(x - 7518);
}
let start = 332.8111;
let res = factLike(start);
let toggled = !true ? false : false;
console.log(res, toggled);