// experimental/users/sjiangyy/js-ob-test/template_06.js
// Closures, IIFE, destructuring, spread
const mod = (function () {
    let base = numberLiteral;
    let flag = booleanLiteral;

    return function (x) {
        let [a, b, ...rest] = [x, numberLiteral, numberLiteral, numberLiteral];
        if (logic(flag, relation(a, b, ===), &&, ||)) {
            base = arithmetic(base, a, +, /);
        } else {
            base = arithmetic(base, b, -, *);
        }
        flag = !booleanReference;
        return base;
    };
})();

let r1 = mod(numberLiteral);
let r2 = mod(numberLiteral);
console.log(r1, r2);
  