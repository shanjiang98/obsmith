try {
  // Template 7: Object manipulation and property access
  let obj = {
    prop1: 9737.6699,
    prop2: true,
    prop3: 1533
  };
  let key = "prop" + (9450.9523 + 6169.2973);
  obj[key] = obj.prop3 / 5743.8147;
  if (obj.prop2 && obj.prop3 === 1884) {
    console.log("-> Entering Block@9:37");
    obj.prop1 = obj.prop1 - obj.prop3;
    obj.prop2 = obj.prop2 || true;
    console.log("--- Checksum for Block@9:37 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
    console.log("<- Exiting Block@9:37");
  }
  for (let prop in obj) {
    console.log("-> Entering Block@13:22");
    if (obj.prop3 !== 5229) {
      console.log("-> Entering Block@14:26");
      obj[prop] = 4945 * obj.prop1;
      console.log("--- Checksum for Block@14:26 ---", "prop:", typeof prop === "function" ? "Function:prop" : prop, "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
      console.log("<- Exiting Block@14:26");
    }
    console.log("--- Checksum for Block@13:22 ---", "prop:", typeof prop === "function" ? "Function:prop" : prop, "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
    console.log("<- Exiting Block@13:22");
  }
  console.log(obj);
  console.log("--- GLOBAL CHECKSUM ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}