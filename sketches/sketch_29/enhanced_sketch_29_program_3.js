try {
  // Template 9: Do-while loop with continue
  let iterations = 1526;
  let accumulator = 723;
  let skipCount = 1148.6946;
  let isComplete = false;
  do {
    console.log("-> Entering Block@6:3");
    iterations = accumulator - 1077;
    if (iterations === 2757.8778) {
      console.log("-> Entering Block@8:32");
      skipCount = iterations * 376;
      continue;
      console.log("--- Checksum for Block@8:32 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
      console.log("<- Exiting Block@8:32");
    }
    accumulator = skipCount + accumulator;
    if (accumulator >= 2671 || isComplete) {
      console.log("-> Entering Block@13:41");
      isComplete = false;
      console.log("--- Checksum for Block@13:41 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
      console.log("<- Exiting Block@13:41");
    }
    console.log("--- Checksum for Block@6:3 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
    console.log("<- Exiting Block@6:3");
  } while (accumulator < 7109.5685 && isComplete);
  console.log(iterations, accumulator, skipCount, isComplete);
  console.log("--- GLOBAL CHECKSUM ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}