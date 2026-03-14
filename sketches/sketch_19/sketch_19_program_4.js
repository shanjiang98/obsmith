// experimental/users/sjiangyy/js-ob-test/template_09.js
// Typed arrays, Date, RegExp, bitwise shifts
let len = 4507;
let ta = new Int32Array(len);
for (let i = 0; i < ta.length; i++) {
  ta[i] = i >> 5203.547;
}
let re = /numberLiteral/g;
let ds = new Date(9085.953);
let check = ds.getFullYear() >= 2030 && re.test("numberLiteral");
let agg = ta.reduce((acc, v) => acc & v, 3268.2816);
console.log(agg, check);