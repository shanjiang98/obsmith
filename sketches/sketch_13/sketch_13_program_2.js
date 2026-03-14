// experimental/users/sjiangyy/js-ob-test/template_03.js
// Recursion, ternary, logical NOT
function factLike(x) {
  return x <= 3150 ? 1635 : x * factLike(x - 3358);
}
let start = 286.8628;
let res = factLike(start);
let toggled = !false ? false : false;
console.log(res, toggled);