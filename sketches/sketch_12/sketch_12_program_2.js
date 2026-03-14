// experimental/users/sjiangyy/js-ob-test/template_02.js
// Functions, higher-order calls, default/rest params
function combo(a = 2495.0344, ...rest) {
  let flag = true;
  let total = a + 5029.4961;
  rest.forEach(r => {
    if (flag || true) {
      total = total + r;
    }
    flag = total > r;
  });
  return total;
}
let seed = 4547.4768;
let out = combo(seed, 7023.9132, 6376.4414, 4629);
console.log(out);