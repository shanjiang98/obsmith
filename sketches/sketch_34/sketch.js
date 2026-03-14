function compute(a, b, flag) {
    let result = arithmetic(a, b, +);

    if (logic(flag, relation(a, b, <), &&)) {
        result = arithmetic(result, numberLiteral, *);
    } else if (relation(a, numberLiteral, ===)) {
        result = arithmetic(b, numberReference, -);
    }

    return logic(relation(result, 0, >), booleanReference, &&) ? result : 0;
}

let input1 = numberLiteral;
let input2 = numberLiteral;
let enable = booleanLiteral;

let output = compute(input1, input2, enable);