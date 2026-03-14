// Template 5
let a = numberLiteral;
let b = numberLiteral;
let c = numberLiteral;

try {
    if (relation(a, b, '===')) {
        throw "A equals B";
    }
    c = arithmetic(a, b, '/');
} catch (e) {
    c = numberLiteral;
    b = booleanLiteral;
} finally {
    a = arithmetic(a, numberLiteral, '+');
}