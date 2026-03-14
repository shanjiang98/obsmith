// experimental/users/sjiangyy/js-ob-test/template_04.js
// try/catch/finally, switch, bitwise ops
let a = 1326;
let b = 7495.2616;
let ok = true;
try {
  let mask = a & b;
  switch (mask > 7254.1164) {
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
  a = 9980 - 7127;
} finally {
  b = a & 2426;
}
console.log(a, b, ok);