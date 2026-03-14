// experimental/users/sjiangyy/js-ob-test/template_01.js
// Arrays, for/for-of, nested ifs, postfix/prefix ops
let n1 = numberLiteral;
let n2 = numberLiteral;
let b1 = booleanLiteral;

let arr = [n1++, --n2, numberLiteral, booleanLiteral, numberLiteral];

for (let i = 0; i < arr.length; i++) {
    if (logic(relation(numberReference, numberReference, <=),
        relation(numberReference, numberReference, >),
            &&, ||)) {
        arr[i] = arithmetic(numberReference, numberReference, +, *);
    }

    for (const v of arr) {
        if (booleanReference) {
            b1 = booleanLiteral;
        }
    }
}

console.log(arr, b1);
