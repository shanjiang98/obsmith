// Template 2
let obj = {
    a: numberLiteral,
    b: numberLiteral,
    c: booleanLiteral
};
let counter = numberLiteral;

while (relation(counter, numberLiteral, '>')) {
    obj.a = arithmetic(obj.a, numberReference, '-');
    if (obj.c) {
        obj.b = arithmetic(obj.a, counter, '+');
        obj.c = logic(obj.c, booleanLiteral, '!');
    } else {
        obj.c = booleanLiteral;
    }
    counter--;
  }