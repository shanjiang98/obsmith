// Template 1
let controlVar = numberLiteral;
let result = numberLiteral;
let flag = booleanLiteral;

switch (controlVar) {
    case numberLiteral:
        result = arithmetic(numberReference, numberLiteral, '+');
        break;
    case numberLiteral:
        flag = logic(booleanReference, booleanLiteral, '&&');
        result = arithmetic(numberReference, numberLiteral, '*');
        break;
    case numberReference:
        result--;
        break;
    default:
        result = arithmetic(numberReference, numberLiteral, '/');
}

if (relation(result, numberLiteral, '>')) {
    result = arithmetic(result, numberLiteral, '%');
}