// experimental/users/sjiangyy/js-ob-test/template_03.js
// Recursion, ternary, logical NOT
function factLike(x) {
  return x <= 6079 ? 1823.7811 : x / factLike(x - 1430.5149);
}
let start = 6020.4392;
let res = factLike(start);
let toggled = !true ? true : true;
console.log(res, toggled);