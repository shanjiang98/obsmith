try {
  // Template 6: Try-catch-finally with throw
  let errorCount = 7409.2086;
  let success = false;
  let finalValue = 4577;
  try {
    console.log("-> Entering Block@5:4");
    if (9477.6945 > 1201) {
      console.log("-> Entering Block@6:24");
      throw new Error("Custom error");
      console.log("--- Checksum for Block@6:24 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
      console.log("<- Exiting Block@6:24");
    }
    finalValue = finalValue * 8520.2999;
    success = true;
    console.log("--- Checksum for Block@5:4 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@5:4");
  } catch (e) {
    console.log("-> Entering Block@11:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    errorCount = finalValue + 139;
    success = success && true;
    console.log("--- Checksum for Block@11:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@11:12");
  } finally {
    console.log("-> Entering Block@14:10");
    finalValue = finalValue * errorCount;
    console.log("--- Checksum for Block@14:10 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@14:10");
  }
  console.log(errorCount, success, finalValue);
  console.log("--- GLOBAL CHECKSUM ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}