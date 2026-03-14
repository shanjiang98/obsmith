try {
  // Template 7: Object manipulation and property access
  let obj = {
    prop1: 8980.9475,
    prop2: false,
    prop3: 8822
  };
  let key = "prop" + (3132.6218 + 4958.3206);
  obj[key] = obj.prop1 * 1854.2048;
  if (obj.prop2 && obj.prop1 === 2033.7004) {
    console.log("-> Entering Block@9:42");
    obj.prop1 = obj.prop1 + obj.prop3;
    obj.prop2 = obj.prop2 || false;
    console.log("--- Checksum for Block@9:42 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
    console.log("<- Exiting Block@9:42");
  }
  for (let prop in obj) {
    console.log("-> Entering Block@13:22");
    if (obj.prop3 !== 8162) {
      console.log("-> Entering Block@14:26");
      obj[prop] = 9678 * obj.prop3;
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