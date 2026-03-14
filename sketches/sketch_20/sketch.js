// experimental/users/sjiangyy/js-ob-test/template_10.js
// Proxy, Reflect, optional chaining, nullish coalescing
let target = { x: numberLiteral, y: numberLiteral, ok: booleanLiteral };
let handler = {
    get(t, prop) {
        if (prop === "x") {
            return arithmetic(t[prop], numberLiteral, +, *);
        }
        return Reflect.get(t, prop);
    },
    set(t, prop, val) {
        if (booleanReference) {
            t[prop] = val ?? numberLiteral;
        }
        return true;
    }
};

let px = new Proxy(target, handler);
let calc = arithmetic(px.x, px?.y ?? numberLiteral, +, /);
let finalFlag = logic(px.ok, booleanLiteral, &&, ||);

console.log(calc, finalFlag);
