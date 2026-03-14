// Template 5: Function with closures
let globalVar = numberLiteral;
let globalFlag = booleanLiteral;

function outer(param1, param2) {
    let local = arithmetic(numberLiteral, numberReference, +, *);
    let innerFlag = booleanLiteral;

    function inner() {
        if (logic(relation(numberReference, numberReference, <=),
            booleanReference, ||, &&)) {
            local = arithmetic(numberReference, numberLiteral, -, +);
            globalVar = arithmetic(numberReference, numberReference, *, /);
        }
        return logic(booleanReference, booleanReference, &&, ||);
    }

    return inner();
}

let result = outer(numberLiteral, booleanLiteral);
console.log(result, globalVar, globalFlag);