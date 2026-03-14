try {
  // Template 2
  let obj = {
    a: 3404.9498,
    b: 9971,
    c: true
  };
  let counter = 1975.4124;
  while (counter > 5432.3886) {
    console.log("-> Entering Block@8:28");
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
    console.log("--- Checksum for Block@8:28 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "counter:", typeof counter === "function" ? "Function:counter" : counter);
    console.log("<- Exiting Block@8:28");
  }
  console.log("--- GLOBAL CHECKSUM ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "counter:", typeof counter === "function" ? "Function:counter" : counter);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}