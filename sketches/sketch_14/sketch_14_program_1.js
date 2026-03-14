// experimental/users/sjiangyy/js-ob-test/template_04.js
// try/catch/finally, switch, bitwise ops
let a = 3423;
let b = 864.3159;
let ok = true;
try {
  let mask = a & b;
  switch (mask > 9952.5131) {
    case true:
      ok = ok || false;
      break;
    case false:
      ok = !ok;
      break;
    default:
      ok = true;
  }
} catch (e) {
  a = 2872 + 4373.9171;
} finally {
  b = a ^ 3014;
}
console.log(a, b, ok);