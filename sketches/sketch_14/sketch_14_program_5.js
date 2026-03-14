// experimental/users/sjiangyy/js-ob-test/template_04.js
// try/catch/finally, switch, bitwise ops
let a = 8632;
let b = 3826;
let ok = false;
try {
  let mask = a | b;
  switch (mask > 8665) {
    case true:
      ok = ok || false;
      break;
    case false:
      ok = !ok;
      break;
    default:
      ok = false;
  }
} catch (e) {
  a = 2011 - 1387;
} finally {
  b = a ^ 5910.9252;
}
console.log(a, b, ok);