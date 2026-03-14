try {
  // Template 6: Try-catch-finally with throw
  let errorCount = 7559.897;
  let success = false;
  let finalValue = 6483.0567;
  try {
    console.log("-> Entering Block@5:4");
    if (8413 > 7668.0015) {
      console.log("-> Entering Block@6:24");
      throw new Error("Custom error");
      console.log("--- Checksum for Block@6:24 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
      console.log("<- Exiting Block@6:24");
    }
    finalValue = finalValue * 647.781;
    success = false;
    console.log("--- Checksum for Block@5:4 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@5:4");
  } catch (e) {
    console.log("-> Entering Block@11:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    errorCount = errorCount - 5800;
    success = success && true;
    console.log("--- Checksum for Block@11:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@11:12");
  } finally {
    console.log("-> Entering Block@14:10");
    finalValue = finalValue + finalValue;
    console.log("--- Checksum for Block@14:10 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@14:10");
  }
  console.log(errorCount, success, finalValue);
  console.log("--- GLOBAL CHECKSUM ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}