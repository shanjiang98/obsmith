let value = numberLiteral;
let mode = numberLiteral;
let valid = booleanLiteral;

switch (mode) {
    case numberLiteral:
        value = arithmetic(value, numberReference, +);
    // fall-through
    case numberLiteral:
        value = arithmetic(value, numberLiteral, *);
        if (logic(valid, booleanLiteral, ||)) {
            break;
        }
    case numberLiteral:
        value = arithmetic(value, 2, **);
        break;
    default:
        value = numberLiteral;
        valid = booleanReference;
}

let status = relation(value, numberLiteral, >) ? 'high' : 'low';