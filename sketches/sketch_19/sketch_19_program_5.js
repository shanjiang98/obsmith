// experimental/users/sjiangyy/js-ob-test/template_09.js
// Typed arrays, Date, RegExp, bitwise shifts
let len = 8706;
let ta = new Int32Array(len);
for (let i = 0; i < ta.length; i++) {
  ta[i] = i >> 4851;
}
let re = /numberLiteral/g;
let ds = new Date(3300.9492);
let check = ds.getFullYear() >= 4002.3425 && re.test("numberLiteral");
let agg = ta.reduce((acc, v) => acc + v, 5725.4777);
console.log(agg, check);