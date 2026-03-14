// Template 8
let v1 = numberLiteral;
let v2 = numberLiteral;
let v3 = numberLiteral;
let b1 = booleanLiteral;

let result = relation(v1, v2, '>')
    ? (b1 ? arithmetic(v1, numberLiteral, '-') : arithmetic(v2, numberLiteral, '+'))
    : (relation(v2, v3, '<') ? v3 : numberLiteral);

result = logic(relation(result, v1, '==='), b1, '&&') ? numberLiteral : result;