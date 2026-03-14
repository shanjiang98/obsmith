let arr = [numberLiteral, numberLiteral, numberLiteral, booleanLiteral, booleanLiteral];
let threshold = numberLiteral;

for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] === 'number') {
        if (relation(arr[i], threshold, >=)) {
            arr[i] = arithmetic(arr[i], numberReference, *, ++);
        } else {
            arr[i] = arithmetic(arr[i], numberLiteral, +);
        }
    } else {
        arr[i] = logic(arr[i], booleanReference, ||);
    }
}

let sum = 0;
for (let j = 0; j < arr.length; j++) {
    sum += (typeof arr[j] === 'number') ? arr[j] : 0;
}