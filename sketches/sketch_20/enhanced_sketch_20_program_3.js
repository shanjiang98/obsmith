try {
  // experimental/users/sjiangyy/js-ob-test/template_10.js
  // Proxy, Reflect, optional chaining, nullish coalescing
  let target = {
    x: 2290.7145,
    y: 2180.0908,
    ok: true
  };
  let handler = {
    get(t, prop) {
      console.log("-> Entering Block@9:15");
      if (prop === "x") {
        console.log("-> Entering Block@10:22");
        return t[prop] * 8704;
        console.log("--- Checksum for Block@10:22 ---", "t:", typeof t === "function" ? "Function:t" : t, "prop:", typeof prop === "function" ? "Function:prop" : prop, "target:", typeof target === "function" ? "Function:target" : target, "handler:", typeof handler === "function" ? "Function:handler" : handler);
        console.log("<- Exiting Block@10:22");
      }
      return Reflect.get(t, prop);
      console.log("--- Checksum for Block@9:15 ---", "t:", typeof t === "function" ? "Function:t" : t, "prop:", typeof prop === "function" ? "Function:prop" : prop, "target:", typeof target === "function" ? "Function:target" : target, "handler:", typeof handler === "function" ? "Function:handler" : handler);
      console.log("<- Exiting Block@9:15");
    },
    set(t, prop, val) {
      console.log("-> Entering Block@15:20");
      if (target.ok) {
        console.log("-> Entering Block@16:19");
        t[prop] = val ?? 8513.2478;
        console.log("--- Checksum for Block@16:19 ---", "t:", typeof t === "function" ? "Function:t" : t, "prop:", typeof prop === "function" ? "Function:prop" : prop, "val:", typeof val === "function" ? "Function:val" : val, "target:", typeof target === "function" ? "Function:target" : target, "handler:", typeof handler === "function" ? "Function:handler" : handler);
        console.log("<- Exiting Block@16:19");
      }
      return true;
      console.log("--- Checksum for Block@15:20 ---", "t:", typeof t === "function" ? "Function:t" : t, "prop:", typeof prop === "function" ? "Function:prop" : prop, "val:", typeof val === "function" ? "Function:val" : val, "target:", typeof target === "function" ? "Function:target" : target, "handler:", typeof handler === "function" ? "Function:handler" : handler);
      console.log("<- Exiting Block@15:20");
    }
  };
  let px = new Proxy(target, handler);
  let calc = px.x + (px?.y ?? 5541.4332);
  let finalFlag = px.ok || true;
  console.log(calc, finalFlag);
  console.log("--- GLOBAL CHECKSUM ---", "target:", typeof target === "function" ? "Function:target" : target, "handler:", typeof handler === "function" ? "Function:handler" : handler, "px:", typeof px === "function" ? "Function:px" : px, "calc:", typeof calc === "function" ? "Function:calc" : calc, "finalFlag:", typeof finalFlag === "function" ? "Function:finalFlag" : finalFlag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}