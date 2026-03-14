try {
  // Template 7
  let globalVar = 8352.405;
  (function () {
    console.log("-> Entering Block@3:13");
    console.log("=> Entering function: anonymous", "Arguments:");
    let localVar = 2470.3484;
    let localBool = true;
    if (localBool || globalVar > localVar) {
      console.log("-> Entering Block@6:41");
      globalVar = globalVar + localVar;
      console.log("--- Checksum for Block@6:41 ---", "localVar:", typeof localVar === "function" ? "Function:localVar" : localVar, "localBool:", typeof localBool === "function" ? "Function:localBool" : localBool, "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar);
      console.log("<- Exiting Block@6:41");
    }
    console.log("--- Checksum for Block@3:13 ---", "localVar:", typeof localVar === "function" ? "Function:localVar" : localVar, "localBool:", typeof localBool === "function" ? "Function:localBool" : localBool, "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar);
    console.log("<- Exiting Block@3:13");
  })();
  console.log("--- GLOBAL CHECKSUM ---", "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}