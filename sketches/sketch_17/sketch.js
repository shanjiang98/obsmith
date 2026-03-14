// experimental/users/sjiangyy/js-ob-test/template_07.js
// Async/Await, Promises, microtasks
async function asyncCalc(x) {
    let boo = booleanLiteral;
    const v1 = await Promise.resolve(arithmetic(x, numberLiteral, +, *));
    const v2 = await new Promise(res => setTimeout(() => res(numberLiteral), numberLiteral));
    if (logic(boo, relation(v1, v2, <), &&, ||)) {
        return arithmetic(v1, v2, -, /);
    }
    return arithmetic(v1, v2, +, *);
}

(async () => {
    let got = await asyncCalc(numberLiteral);
    console.log(got);
})();
  