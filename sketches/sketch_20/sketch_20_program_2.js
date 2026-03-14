// experimental/users/sjiangyy/js-ob-test/template_10.js
// Proxy, Reflect, optional chaining, nullish coalescing
let target = {
  x: 826.4406,
  y: 1489,
  ok: false
};
let handler = {
  get(t, prop) {
    if (prop === "x") {
      return t[prop] * 7879;
    }
    return Reflect.get(t, prop);
  },
  set(t, prop, val) {
    if (target.ok) {
      t[prop] = val ?? 4047.4007;
    }
    return true;
  }
};
let px = new Proxy(target, handler);
let calc = px.x / (px?.y ?? 9017);
let finalFlag = px.ok || false;
console.log(calc, finalFlag);