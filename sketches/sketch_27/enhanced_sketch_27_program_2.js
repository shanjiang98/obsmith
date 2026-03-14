try {
  // Template 7: Object manipulation and property access
  let obj = {
    prop1: 1340.0337,
    prop2: true,
    prop3: 3348.3794
  };
  let key = "prop" + (5784 - 9964.8976);
  obj[key] = obj.prop3 * 2087;
  if (obj.prop2 || obj.prop3 === 8813.1163) {
    console.log("-> Entering Block@9:42");
    obj.prop1 = obj.prop3 - obj.prop1;
    obj.prop2 = obj.prop2 && true;
    console.log("--- Checksum for Block@9:42 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
    console.log("<- Exiting Block@9:42");
  }
  for (let prop in obj) {
    console.log("-> Entering Block@13:22");
    if (obj.prop1 !== 226.8526) {
      console.log("-> Entering Block@14:30");
      obj[prop] = 418 * obj.prop1;
      console.log("--- Checksum for Block@14:30 ---", "prop:", typeof prop === "function" ? "Function:prop" : prop, "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
      console.log("<- Exiting Block@14:30");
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