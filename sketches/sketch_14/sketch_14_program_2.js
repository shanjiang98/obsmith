// experimental/users/sjiangyy/js-ob-test/template_04.js
// try/catch/finally, switch, bitwise ops
let a = 1265.3851;
let b = 1523;
let ok = true;
try {
  let mask = a & b;
  switch (mask > 8153.0381) {
    case true:
      ok = ok && false;
      break;
    case false:
      ok = !ok;
      break;
    default:
      ok = false;
  }
} catch (e) {
  a = 9446 + 8681.4196;
} finally {
  b = a ^ 8860;
}
console.log(a, b, ok);