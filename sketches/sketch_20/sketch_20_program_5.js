// experimental/users/sjiangyy/js-ob-test/template_10.js
// Proxy, Reflect, optional chaining, nullish coalescing
let target = {
  x: 2909,
  y: 9860.6744,
  ok: true
};
let handler = {
  get(t, prop) {
    if (prop === "x") {
      return t[prop] + 9638;
    }
    return Reflect.get(t, prop);
  },
  set(t, prop, val) {
    if (target.ok) {
      t[prop] = val ?? 1327;
    }
    return true;
  }
};
let px = new Proxy(target, handler);
let calc = px.x + (px?.y ?? 9491);
let finalFlag = px.ok || true;
console.log(calc, finalFlag);