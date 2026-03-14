// experimental/users/sjiangyy/js-ob-test/template_04.js
// try/catch/finally, switch, bitwise ops
let a = 2475;
let b = 4015.0403;
let ok = false;
try {
  let mask = a | b;
  switch (mask > 3849.8748) {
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
  a = 1510.9293 - 3558;
} finally {
  b = a & 3466.5851;
}
console.log(a, b, ok);