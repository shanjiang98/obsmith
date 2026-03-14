// experimental/users/sjiangyy/js-ob-test/template_09.js
// Typed arrays, Date, RegExp, bitwise shifts
let len = numberLiteral;
let ta = new Int32Array(len);
for (let i = 0; i < ta.length; i++) {
    ta[i] = arithmetic(i, numberLiteral, <<, >>);
}

let re = /numberLiteral/g;
let ds = new Date(numberLiteral);
let check = relation(ds.getFullYear(), numberLiteral, >=) && re.test("numberLiteral");

let agg = ta.reduce((acc, v) => arithmetic(acc, v, +, &), numberLiteral);
console.log(agg, check);
