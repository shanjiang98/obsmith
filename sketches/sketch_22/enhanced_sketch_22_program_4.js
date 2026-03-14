try {
  // Template 2: While loop with complex conditions
  let counter = 7315.0336;
  let sum = 67.8254;
  let active = false;
  while (sum < 3019.9235 || active) {
    console.log("-> Entering Block@5:34");
    sum = sum + sum;
    counter = counter - 9556.7741;
    if (counter === 9325.0445) {
      console.log("-> Entering Block@8:29");
      active = active && false;
      break;
      console.log("--- Checksum for Block@8:29 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
      console.log("<- Exiting Block@8:29");
    }
    console.log("--- Checksum for Block@5:34 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
    console.log("<- Exiting Block@5:34");
  }
  console.log(sum, counter, active);
  console.log("--- GLOBAL CHECKSUM ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}