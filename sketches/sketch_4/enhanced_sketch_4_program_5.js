try {
  // Template 4: Object Properties and Methods
  let obj = {
    prop1: 9755.2038,
    prop2: false,
    prop3: {
      nested_prop: 3746.0802
    },
    action: function () {
      console.log("-> Entering Block@8:22");
      console.log("=> Entering function: anonymous", "Arguments:");
      if (this.prop2) {
        console.log("-> Entering Block@9:20");
        this.prop1 = this.prop1 + this.prop3.nested_prop;
        console.log("--- Checksum for Block@9:20 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
        console.log("<- Exiting Block@9:20");
      } else {
        console.log("-> Entering Block@11:11");
        this.prop1 = this.prop1 - this.prop3.nested_prop;
        console.log("--- Checksum for Block@11:11 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
        console.log("<- Exiting Block@11:11");
      }
      console.log("--- Checksum for Block@8:22 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
      console.log("<- Exiting Block@8:22");
    }
  };
  obj.action();
  if (obj.prop2) {
    console.log("-> Entering Block@17:15");
    obj.prop2 = !obj.prop2;
    obj.action();
    console.log("--- Checksum for Block@17:15 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
    console.log("<- Exiting Block@17:15");
  }
  let final_prop = obj.prop1;
  console.log("--- GLOBAL CHECKSUM ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "final_prop:", typeof final_prop === "function" ? "Function:final_prop" : final_prop);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}