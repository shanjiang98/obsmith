let index = numberLiteral;
let total = numberLiteral;
let running = booleanLiteral;

do {
    total = arithmetic(total, index, +);
    index = arithmetic(index, 1, +, ++);

    if (relation(total, numberReference, >=)) {
        running = logic(running, booleanLiteral, &&);
    }

} while (logic(running, relation(index, numberLiteral, <), &&));

let avg = total / index;