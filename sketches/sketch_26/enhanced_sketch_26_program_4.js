try {
  // Template 6: Try-catch-finally with throw
  let errorCount = 6017.1175;
  let success = true;
  let finalValue = 7920;
  try {
    console.log("-> Entering Block@5:4");
    if (1883 > 4804) {
      console.log("-> Entering Block@6:19");
      throw new Error("Custom error");
      console.log("--- Checksum for Block@6:19 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
      console.log("<- Exiting Block@6:19");
    }
    finalValue = finalValue * 6851;
    success = true;
    console.log("--- Checksum for Block@5:4 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@5:4");
  } catch (e) {
    console.log("-> Entering Block@11:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    errorCount = errorCount - 5861.3169;
    success = success || true;
    console.log("--- Checksum for Block@11:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@11:12");
  } finally {
    console.log("-> Entering Block@14:10");
    finalValue = finalValue + errorCount;
    console.log("--- Checksum for Block@14:10 ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
    console.log("<- Exiting Block@14:10");
  }
  console.log(errorCount, success, finalValue);
  console.log("--- GLOBAL CHECKSUM ---", "errorCount:", typeof errorCount === "function" ? "Function:errorCount" : errorCount, "success:", typeof success === "function" ? "Function:success" : success, "finalValue:", typeof finalValue === "function" ? "Function:finalValue" : finalValue);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}