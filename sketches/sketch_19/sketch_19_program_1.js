// experimental/users/sjiangyy/js-ob-test/template_09.js
// Typed arrays, Date, RegExp, bitwise shifts
let len = 1699.8912;
let ta = new Int32Array(len);
for (let i = 0; i < ta.length; i++) {
  ta[i] = i << 2983.3133;
}
let re = /numberLiteral/g;
let ds = new Date(806.844);
let check = ds.getFullYear() >= 4382.316 && re.test("numberLiteral");
let agg = ta.reduce((acc, v) => acc & v, 6725);
console.log(agg, check);