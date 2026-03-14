// experimental/users/sjiangyy/js-ob-test/template_03.js
// Recursion, ternary, logical NOT
function factLike(x) {
  return x <= 969 ? 8408 : x / factLike(x - 2864.5039);
}
let start = 2795.5029;
let res = factLike(start);
let toggled = !false ? true : true;
console.log(res, toggled);