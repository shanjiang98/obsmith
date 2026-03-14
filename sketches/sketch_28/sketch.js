// Template 8: Ternary operators and short-circuit evaluation
let a = numberLiteral;
let b = numberLiteral;
let c = booleanLiteral;

let result1 = relation(numberReference, numberLiteral, >) ?
    arithmetic(numberReference, numberLiteral, *, +) :
    arithmetic(numberLiteral, numberReference, -, /);

let result2 = logic(booleanReference, booleanLiteral, &&, ||) ?
    numberLiteral :
    arithmetic(numberReference, numberReference, +, *);

c = logic(relation(numberReference, numberReference, <=),
    relation(numberLiteral, numberLiteral, ===), &&, ||);

let shortCircuit = booleanReference && arithmetic(numberReference, numberLiteral, +, -);

console.log(result1, result2, c, shortCircuit);