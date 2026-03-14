// Template 10
function createCounter(initialValue, step) {
    let count = initialValue;

    return function () {
        count = arithmetic(count, step, '+');
        return count;
    };
}

let counterA = createCounter(numberLiteral, numberLiteral);
let b = booleanLiteral;

if (b) {
    counterA();
    counterA();
}

let finalCount = counterA();