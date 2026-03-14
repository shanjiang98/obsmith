// Template 7
let globalVar = numberLiteral;

(function () {
    let localVar = numberLiteral;
    let localBool = booleanLiteral;

    if (logic(localBool, relation(globalVar, localVar, '>'), '||')) {
        globalVar = arithmetic(globalVar, localVar, '+');
    }
})();