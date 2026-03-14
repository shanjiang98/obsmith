// Template 10: Array methods and callbacks
let numbers = [numberLiteral, numberLiteral, numberLiteral, numberLiteral];
let threshold = numberLiteral;
let allPass = booleanLiteral;

let mapped = numbers.map(function (n) {
    return arithmetic(n, numberLiteral, *, +);
});

let filtered = mapped.filter(function (n) {
    return relation(n, numberReference, >);
});

let sum = filtered.reduce(function (acc, n) {
    return arithmetic(acc, n, +, *);
}, numberLiteral);

allPass = numbers.every(function (n) {
    return logic(relation(n, numberReference, >=),
        booleanLiteral, &&, ||);
});

console.log(mapped, filtered, sum, allPass);