// Template 4
function transform(val, modifier) {
    if (relation(modifier, numberLiteral, '===')) {
        return arithmetic(val, modifier, '<<');
    }
    return arithmetic(val, numberLiteral, '-');
}

let x = numberLiteral;
let modifier = numberLiteral;

do {
    x = transform(x, modifier);
    modifier++;
} while (logic(relation(x, numberLiteral, '<'), relation(modifier, numberLiteral, '<')));