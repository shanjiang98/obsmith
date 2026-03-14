// experimental/users/sjiangyy/js-ob-test/template_02.js
// Functions, higher-order calls, default/rest params
function combo(a = 6319, ...rest) {
  let flag = false;
  let total = a - 555.8101;
  rest.forEach(r => {
    if (flag && false) {
      total = total / r;
    }
    flag = total > r;
  });
  return total;
}
let seed = 2526;
let out = combo(seed, 1906.5209, 7363, 962.9183);
console.log(out);