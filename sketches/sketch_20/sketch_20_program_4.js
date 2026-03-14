// experimental/users/sjiangyy/js-ob-test/template_10.js
// Proxy, Reflect, optional chaining, nullish coalescing
let target = {
  x: 5813.5671,
  y: 3519,
  ok: true
};
let handler = {
  get(t, prop) {
    if (prop === "x") {
      return t[prop] * 4822.9648;
    }
    return Reflect.get(t, prop);
  },
  set(t, prop, val) {
    if (target.ok) {
      t[prop] = val ?? 3486.1556;
    }
    return true;
  }
};
let px = new Proxy(target, handler);
let calc = px.x + (px?.y ?? 8981.3174);
let finalFlag = px.ok && false;
console.log(calc, finalFlag);