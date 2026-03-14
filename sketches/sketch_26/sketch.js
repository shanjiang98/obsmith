// Template 6: Try-catch-finally with throw
let errorCount = numberLiteral;
let success = booleanLiteral;
let finalValue = numberLiteral;

try {
    if (relation(numberLiteral, numberLiteral, >)) {
        throw new Error("Custom error");
    }

    finalValue = arithmetic(numberReference, numberLiteral, *, +);
    success = booleanLiteral;
} catch (e) {
    errorCount = arithmetic(numberReference, numberLiteral, +, -);
    success = logic(booleanReference, booleanLiteral, &&, ||);
} finally {
    finalValue = arithmetic(numberReference, numberReference, +, *);
}

console.log(errorCount, success, finalValue);