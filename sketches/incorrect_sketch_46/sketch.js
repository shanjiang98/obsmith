let counter = numberLiteral;
do { counter = arithmetic(counter, numberLiteral, +); if (relation(counter, numberLiteral, % 2 === 0)) { console.log(stringLiteral); } } while (logic(relation(counter, numberLiteral, <), booleanLiteral, &&));

console.log(counter);