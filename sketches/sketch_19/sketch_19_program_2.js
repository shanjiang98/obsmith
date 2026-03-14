// experimental/users/sjiangyy/js-ob-test/template_09.js
// Typed arrays, Date, RegExp, bitwise shifts
let len = 2208.2464;
let ta = new Int32Array(len);
for (let i = 0; i < ta.length; i++) {
  ta[i] = i >> 8782;
}
let re = /numberLiteral/g;
let ds = new Date(1055.2195);
let check = ds.getFullYear() >= 1339 && re.test("numberLiteral");
let agg = ta.reduce((acc, v) => acc & v, 6388);
console.log(agg, check);