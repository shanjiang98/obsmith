// experimental/users/sjiangyy/js-ob-test/template_02.js
// Functions, higher-order calls, default/rest params
function combo(a = 9826.0626, ...rest) {
  let flag = false;
  let total = a + 206;
  rest.forEach(r => {
    if (flag || true) {
      total = total + r;
    }
    flag = total > r;
  });
  return total;
}
let seed = 1530;
let out = combo(seed, 1396, 9225, 715);
console.log(out);