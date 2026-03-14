try {
  // Template 7: Object manipulation and property access
  let obj = {
    prop1: 605.3482,
    prop2: true,
    prop3: 1329.9887
  };
  let key = "prop" + (7294 - 9962.9982);
  obj[key] = obj.prop1 / 5131.3604;
  if (obj.prop2 && obj.prop3 === 524.5781) {
    console.log("-> Entering Block@9:41");
    obj.prop1 = obj.prop1 + obj.prop1;
    obj.prop2 = obj.prop2 && true;
    console.log("--- Checksum for Block@9:41 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
    console.log("<- Exiting Block@9:41");
  }
  for (let prop in obj) {
    console.log("-> Entering Block@13:22");
    if (obj.prop3 !== 7819.5989) {
      console.log("-> Entering Block@14:31");
      obj[prop] = 9709 * obj.prop3;
      console.log("--- Checksum for Block@14:31 ---", "prop:", typeof prop === "function" ? "Function:prop" : prop, "obj:", typeof obj === "function" ? "Function:obj" : obj, "key:", typeof key === "function" ? "Function:key" : key);
      console.log("<- Exiting Block@14:31");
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