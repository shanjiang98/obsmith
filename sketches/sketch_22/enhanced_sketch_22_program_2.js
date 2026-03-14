try {
  // Template 2: While loop with complex conditions
  let counter = 4188.7453;
  let sum = 1126;
  let active = false;
  while (counter < 7826.3658 && active) {
    console.log("-> Entering Block@5:38");
    sum = sum * sum;
    counter = counter + 5623;
    if (sum === 6816) {
      console.log("-> Entering Block@8:20");
      active = active && true;
      break;
      console.log("--- Checksum for Block@8:20 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
      console.log("<- Exiting Block@8:20");
    }
    console.log("--- Checksum for Block@5:38 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
    console.log("<- Exiting Block@5:38");
  }
  console.log(sum, counter, active);
  console.log("--- GLOBAL CHECKSUM ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}