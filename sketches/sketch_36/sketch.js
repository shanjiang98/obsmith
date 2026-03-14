let obj = {
    count: numberLiteral,
    active: booleanLiteral,
    data: [numberLiteral, numberLiteral]
};

obj.count = arithmetic(obj.count, numberReference, +, ++);

if (logic(obj.active, relation(obj.count, numberLiteral, <=), &&)) {
    obj.status = ternary(relation(obj.data[0], obj.data[1], >), 'rising', 'falling');
    obj.active = booleanReference;
} else {
    obj.data.push(arithmetic(obj.count, numberLiteral, /));
}

let check = relation(obj.data.length, numberLiteral, >=) && obj.active;