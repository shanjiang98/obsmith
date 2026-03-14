let a = numberLiteral;
let b = numberLiteral;
let enabled = booleanLiteral;
let ready = booleanReference;

let step1 = logic(relation(a, numberLiteral, >), enabled, &&);
let step2 = logic(relation(b, numberLiteral, <), ready, ||);

let proceed = step1 && (arithmetic(a, b, +) > numberLiteral);
let result = proceed || (logic(ready, enabled, &&) && relation(a, b, !==));

if (result) {
    a = arithmetic(a, numberReference, *);
    enabled = ternary(result, booleanLiteral, booleanReference);
}