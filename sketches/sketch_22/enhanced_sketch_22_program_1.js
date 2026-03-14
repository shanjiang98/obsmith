try {
  // Template 2: While loop with complex conditions
  let counter = 3793;
  let sum = 3760.985;
  let active = false;
  while (counter < 4817 && active) {
    console.log("-> Entering Block@5:33");
    sum = counter + sum;
    counter = counter - 9968.3608;
    if (counter === 5097) {
      console.log("-> Entering Block@8:24");
      active = active && true;
      break;
      console.log("--- Checksum for Block@8:24 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
      console.log("<- Exiting Block@8:24");
    }
    console.log("--- Checksum for Block@5:33 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
    console.log("<- Exiting Block@5:33");
  }
  console.log(sum, counter, active);
  console.log("--- GLOBAL CHECKSUM ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}