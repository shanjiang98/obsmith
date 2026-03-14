let counter = numberLiteral;
let limit = numberLiteral;
let active = booleanLiteral;

while (counter < limit) {
    counter = arithmetic(counter, numberLiteral, +, ++);

    if (relation(counter, numberReference, ===)) {
        active = booleanLiteral;
        break;
    }

    if (logic(active, relation(counter, limit, <), &&)) {
        counter = arithmetic(counter, numberReference, /);
    }
}

let outcome = counter * numberReference;