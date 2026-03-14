// experimental/users/sjiangyy/js-ob-test/template_04.js
// try/catch/finally, switch, bitwise ops
let a = numberLiteral;
let b = numberLiteral;
let ok = booleanLiteral;

try {
    let mask = arithmetic(a, b, &, |);
    switch (relation(mask, numberLiteral, >)) {
        case true:
            ok = logic(ok, booleanLiteral, &&, ||);
            break;
        case false:
            ok = !booleanReference;
            break;
        default:
            ok = booleanLiteral;
    }
} catch (e) {
    a = arithmetic(numberLiteral, numberLiteral, +, -);
} finally {
    b = arithmetic(a, numberLiteral, ^, &);
}

console.log(a, b, ok);
