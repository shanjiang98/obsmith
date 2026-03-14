// Template 4: Switch statement with fall-through
let value = numberLiteral;
let result = numberLiteral;
let processed = booleanLiteral;

switch (arithmetic(numberReference, numberLiteral, %, +)) {
    case numberLiteral:
        result = arithmetic(numberReference, numberLiteral, *, -);
        processed = booleanLiteral;
        break;
    case numberLiteral:
        result = arithmetic(numberReference, numberReference, +, /);
    // fall through
    case numberLiteral:
        processed = logic(booleanReference, booleanLiteral, &&, ||);
        break;
    default:
        result = numberLiteral;
        processed = booleanLiteral;
}

console.log(result, processed);