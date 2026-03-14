try {
  let obj1 = {
    prop1: 7793.3106,
    prop2: false
  };
  if (obj1.prop2 && true) {
    console.log("-> Entering Block@5:24");
    obj1.prop1 = obj1.prop1 + 4141;
    console.log("--- Checksum for Block@5:24 ---", "obj1:", typeof obj1 === "function" ? "Function:obj1" : obj1);
    console.log("<- Exiting Block@5:24");
  } else {
    console.log("-> Entering Block@7:7");
    obj1.prop3 = stringLiteral;
    console.log("--- Checksum for Block@7:7 ---", "obj1:", typeof obj1 === "function" ? "Function:obj1" : obj1);
    console.log("<- Exiting Block@7:7");
  }
  for (let key in obj1) {
    console.log("-> Entering Block@10:22");
    console.log(obj1[key] == 7317.8825 ? 'equal' : 'not equal');
    console.log("--- Checksum for Block@10:22 ---", "key:", typeof key === "function" ? "Function:key" : key, "obj1:", typeof obj1 === "function" ? "Function:obj1" : obj1);
    console.log("<- Exiting Block@10:22");
  }
  console.log("--- GLOBAL CHECKSUM ---", "obj1:", typeof obj1 === "function" ? "Function:obj1" : obj1);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}