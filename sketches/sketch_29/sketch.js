// Template 9: Do-while loop with continue
let iterations = numberLiteral;
let accumulator = numberLiteral;
let skipCount = numberLiteral;
let isComplete = booleanLiteral;

do {
    iterations = arithmetic(numberReference, numberLiteral, +, -);

    if (relation(numberReference, numberLiteral, ===)) {
        skipCount = arithmetic(numberReference, numberLiteral, +, *);
        continue;
    }

    accumulator = arithmetic(numberReference, numberReference, +, *);

    if (logic(relation(numberReference, numberLiteral, >=),
        booleanReference, ||, &&)) {
        isComplete = booleanLiteral;
    }
} while (logic(relation(numberReference, numberLiteral, <),
    booleanReference, &&, ||));

console.log(iterations, accumulator, skipCount, isComplete);