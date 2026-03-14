// experimental/users/sjiangyy/js-ob-test/template_10.js
// Proxy, Reflect, optional chaining, nullish coalescing
let target = {
  x: 2290.7145,
  y: 2180.0908,
  ok: true
};
let handler = {
  get(t, prop) {
    if (prop === "x") {
      return t[prop] * 8704;
    }
    return Reflect.get(t, prop);
  },
  set(t, prop, val) {
    if (target.ok) {
      t[prop] = val ?? 8513.2478;
    }
    return true;
  }
};
let px = new Proxy(target, handler);
let calc = px.x + (px?.y ?? 5541.4332);
let finalFlag = px.ok || true;
console.log(calc, finalFlag);