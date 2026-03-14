let obj1 = { prop1: numberLiteral, prop2: booleanLiteral };
if (logic(obj1.prop2, booleanLiteral, &&)) { obj1.prop1 = arithmetic(obj1.prop1, numberLiteral, +, *); } else { obj1.prop3 = stringLiteral; }

for (let key in obj1) { console.log(relation(obj1[key], numberLiteral, ==) ? 'equal' : 'not equal'); }