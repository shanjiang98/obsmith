try {
  // Template 2: While loop with complex conditions
  let counter = 1823;
  let sum = 9644;
  let active = false;
  while (counter < 2314 || active) {
    console.log("-> Entering Block@5:33");
    sum = counter + counter;
    counter = counter + 6780;
    if (counter === 7403.4478) {
      console.log("-> Entering Block@8:29");
      active = active && true;
      break;
      console.log("--- Checksum for Block@8:29 ---", "counter:", typeof counter === "function" ? "Function:counter" : counter, "sum:", typeof sum === "function" ? "Function:sum" : sum, "active:", typeof active === "function" ? "Function:active" : active);
      console.log("<- Exiting Block@8:29");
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