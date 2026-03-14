try {
  // Template 2
  let obj = {
    a: 983,
    b: 8586,
    c: false
  };
  let counter = 3069;
  while (counter > 4816) {
    console.log("-> Entering Block@8:23");
    obj.a = obj.a - obj.b;
    if (obj.c) {
      console.log("-> Entering Block@10:13");
      obj.b = obj.a + counter;
      obj.c = !obj.c;
      console.log("--- Checksum for Block@10:13 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "counter:", typeof counter === "function" ? "Function:counter" : counter);
      console.log("<- Exiting Block@10:13");
    } else {
      console.log("-> Entering Block@13:9");
      obj.c = false;
      console.log("--- Checksum for Block@13:9 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "counter:", typeof counter === "function" ? "Function:counter" : counter);
      console.log("<- Exiting Block@13:9");
    }
    counter--;
    console.log("--- Checksum for Block@8:23 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "counter:", typeof counter === "function" ? "Function:counter" : counter);
    console.log("<- Exiting Block@8:23");
  }
  console.log("--- GLOBAL CHECKSUM ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "counter:", typeof counter === "function" ? "Function:counter" : counter);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}