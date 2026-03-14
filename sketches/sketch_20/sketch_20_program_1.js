// experimental/users/sjiangyy/js-ob-test/template_10.js
// Proxy, Reflect, optional chaining, nullish coalescing
let target = {
  x: 203,
  y: 9817.213,
  ok: true
};
let handler = {
  get(t, prop) {
    if (prop === "x") {
      return t[prop] * 74.4582;
    }
    return Reflect.get(t, prop);
  },
  set(t, prop, val) {
    if (target.ok) {
      t[prop] = val ?? 5405.4233;
    }
    return true;
  }
};
let px = new Proxy(target, handler);
let calc = px.x + (px?.y ?? 7379.046);
let finalFlag = px.ok || false;
console.log(calc, finalFlag);