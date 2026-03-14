// experimental/users/sjiangyy/js-ob-test/template_02.js
// Functions, higher-order calls, default/rest params
function combo(a = numberLiteral, ...rest) {
    let flag = booleanLiteral;
    let total = arithmetic(a, numberLiteral, +, -);
    rest.forEach(r => {
        if (logic(flag, booleanLiteral, &&, ||)) {
            total = arithmetic(total, r, +, /);
        }
        flag = relation(total, r, >);
    });
    return total;
}

let seed = numberLiteral;
let out = combo(seed, numberLiteral, numberLiteral, numberLiteral);
console.log(out);
  