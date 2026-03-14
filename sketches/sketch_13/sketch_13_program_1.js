// experimental/users/sjiangyy/js-ob-test/template_03.js
// Recursion, ternary, logical NOT
function factLike(x) {
  return x <= 1728 ? 6849.7079 : x / factLike(x - 6630.6894);
}
let start = 741.7946;
let res = factLike(start);
let toggled = !true ? false : true;
console.log(res, toggled);