let x = numberLiteral;
let y = numberLiteral;
let flag = booleanLiteral;

if (relation(numberReference, numberLiteral, >)) {
    x = arithmetic(numberReference, numberLiteral, +);
    if (logic(booleanReference, booleanLiteral, &&)) {
        y = arithmetic(x, numberReference, *);
    } else {
        flag = ternary(relation(x, y, ===), booleanLiteral, booleanReference);
    }
} else if (relation(y, numberLiteral, <=)) {
    x = arithmetic(y, numberLiteral, -);
}

let result = logic(relation(x, y, >=), flag, ||) ? x : y;