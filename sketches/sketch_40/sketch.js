let value = numberLiteral;
let safeMode = booleanLiteral;
let result = null;

try {
    if (relation(value, 0, ===)) {
        if (logic(safeMode, booleanLiteral, !, ||)) {
            throw "Division by zero";
        }
    }

    result = arithmetic(numberReference, value, /);

    if (relation(result, numberLiteral, <)) {
        throw relation(result, numberLiteral, <=);
    }

} catch (e) {
    result = numberLiteral;
    safeMode = booleanReference;
    console.log("Error handled:", e);
}

let success = logic(safeMode, relation(result, null, !==), &&);