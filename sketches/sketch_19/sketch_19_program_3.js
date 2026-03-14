// experimental/users/sjiangyy/js-ob-test/template_09.js
// Typed arrays, Date, RegExp, bitwise shifts
let len = 4626.1517;
let ta = new Int32Array(len);
for (let i = 0; i < ta.length; i++) {
  ta[i] = i << 3263.2921;
}
let re = /numberLiteral/g;
let ds = new Date(1882.9627);
let check = ds.getFullYear() >= 1677 && re.test("numberLiteral");
let agg = ta.reduce((acc, v) => acc + v, 5815.5983);
console.log(agg, check);