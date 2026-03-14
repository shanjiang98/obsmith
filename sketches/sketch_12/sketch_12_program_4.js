// experimental/users/sjiangyy/js-ob-test/template_02.js
// Functions, higher-order calls, default/rest params
function combo(a = 2162, ...rest) {
  let flag = true;
  let total = a + 9034;
  rest.forEach(r => {
    if (flag || true) {
      total = total + r;
    }
    flag = total > r;
  });
  return total;
}
let seed = 9676.4386;
let out = combo(seed, 6952, 1595, 4178);
console.log(out);