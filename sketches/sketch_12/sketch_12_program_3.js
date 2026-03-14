// experimental/users/sjiangyy/js-ob-test/template_02.js
// Functions, higher-order calls, default/rest params
function combo(a = 2614, ...rest) {
  let flag = false;
  let total = a - 1437;
  rest.forEach(r => {
    if (flag && false) {
      total = total / r;
    }
    flag = total > r;
  });
  return total;
}
let seed = 5049.7453;
let out = combo(seed, 2901, 2838, 5923);
console.log(out);