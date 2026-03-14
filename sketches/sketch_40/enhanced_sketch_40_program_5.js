try {
  let value = 5176.729;
  let safeMode = true;
  let result = null;
  try {
    console.log("-> Entering Block@4:4");
    if (value === 0) {
      console.log("-> Entering Block@5:19");
      if (safeMode || false) {
        console.log("-> Entering Block@6:27");
        throw "Division by zero";
        console.log("--- Checksum for Block@6:27 ---", "value:", typeof value === "function" ? "Function:value" : value, "safeMode:", typeof safeMode === "function" ? "Function:safeMode" : safeMode, "result:", typeof result === "function" ? "Function:result" : result);
        console.log("<- Exiting Block@6:27");
      }
      console.log("--- Checksum for Block@5:19 ---", "value:", typeof value === "function" ? "Function:value" : value, "safeMode:", typeof safeMode === "function" ? "Function:safeMode" : safeMode, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@5:19");
    }
    result = value / value;
    if (result < 7174) {
      console.log("-> Entering Block@11:21");
      throw result <= 3401;
      console.log("--- Checksum for Block@11:21 ---", "value:", typeof value === "function" ? "Function:value" : value, "safeMode:", typeof safeMode === "function" ? "Function:safeMode" : safeMode, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@11:21");
    }
    console.log("--- Checksum for Block@4:4 ---", "value:", typeof value === "function" ? "Function:value" : value, "safeMode:", typeof safeMode === "function" ? "Function:safeMode" : safeMode, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@4:4");
  } catch (e) {
    console.log("-> Entering Block@14:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    result = 2114.6022;
    safeMode = safeMode;
    console.log("Error handled:", e);
    console.log("--- Checksum for Block@14:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "value:", typeof value === "function" ? "Function:value" : value, "safeMode:", typeof safeMode === "function" ? "Function:safeMode" : safeMode, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@14:12");
  }
  let success = safeMode && result !== null;
  console.log("--- GLOBAL CHECKSUM ---", "value:", typeof value === "function" ? "Function:value" : value, "safeMode:", typeof safeMode === "function" ? "Function:safeMode" : safeMode, "result:", typeof result === "function" ? "Function:result" : result, "success:", typeof success === "function" ? "Function:success" : success);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}