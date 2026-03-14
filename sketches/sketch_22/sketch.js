// Template 2: While loop with complex conditions
let counter = numberLiteral;
let sum = numberLiteral;
let active = booleanLiteral;

while (logic(relation(numberReference, numberLiteral, <),
    booleanReference, &&, ||)) {
    sum = arithmetic(numberReference, numberReference, +, *);
    counter = arithmetic(numberReference, numberLiteral, +, -);

    if (relation(numberReference, numberLiteral, ===)) {
        active = logic(booleanReference, booleanLiteral, ||, &&);
        break;
    }
}

console.log(sum, counter, active);