try {
  // Template 2: While loop with complex conditions
  let counter = 2185.5914;
  let sum = 1643.5492;
  let active = true;
  while (sum < 4368.4495 && active) {
    console.log("-> Entering Block@5:34");
    sum = counter * sum;
    counter = counter + 5026;
    if (sum === 6700) {
      console.log("-> Entering Block@8:20");
      active = active || false;
      break;
      console.log("--- Checksum for Block@8:20 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
      console.log("<- Exiting Block@8:20");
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