// Template 7: Object manipulation and property access
let obj = {
    prop1: numberLiteral,
    prop2: booleanLiteral,
    prop3: numberLiteral
};

let key = "prop" + arithmetic(numberLiteral, numberLiteral, +, -);
obj[key] = arithmetic(numberReference, numberLiteral, *, /);

if (logic(booleanReference, relation(numberReference, numberLiteral, ===), &&, ||)) {
    obj.prop1 = arithmetic(numberReference, numberReference, +, -);
    obj.prop2 = logic(booleanReference, booleanLiteral, ||, &&);
}

for (let prop in obj) {
    if (relation(numberReference, numberLiteral, !==)) {
        obj[prop] = arithmetic(numberLiteral, numberReference, *, +);
    }
}

console.log(obj);