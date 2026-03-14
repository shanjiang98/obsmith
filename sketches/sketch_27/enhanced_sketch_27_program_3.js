try {
  // Template 7: Object manipulation and property access
  let obj = {
    prop1: 7886,
    prop2: false,
    prop3: 2551
  };
  let key = "prop" + (8443 - 4850.2212);
  obj[key] = obj.prop3 / 6389;
  if (obj.prop2 && obj.prop3 === 9421.0932) {
    console.log("-> Entering Block@9:42");
    obj.prop1 = obj.prop3 - obj.prop1;
    obj.prop2 = obj.prop2 && true;
    console.log("--- Checksum for Block@9:42 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
    console.log("<- Exiting Block@9:42");
  }
  for (let prop in obj) {
    console.log("-> Entering Block@13:22");
    if (obj.prop1 !== 438) {
      console.log("-> Entering Block@14:25");
      obj[prop] = 102 * obj.prop1;
      console.log("--- Checksum for Block@14:25 ---", "prop:", typeof prop === "function" ? "Function:prop" : prop, "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
      console.log("<- Exiting Block@14:25");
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