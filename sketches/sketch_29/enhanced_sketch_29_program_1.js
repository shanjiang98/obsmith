try {
  // Template 9: Do-while loop with continue
  let iterations = 6779.3532;
  let accumulator = 6330;
  let skipCount = 4794.5062;
  let isComplete = false;
  do {
    console.log("-> Entering Block@6:3");
    iterations = skipCount - 2306.6144;
    if (skipCount === 2851.3658) {
      console.log("-> Entering Block@8:31");
      skipCount = skipCount + 3866.5238;
      continue;
      console.log("--- Checksum for Block@8:31 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
      console.log("<- Exiting Block@8:31");
    }
    accumulator = skipCount * accumulator;
    if (iterations >= 3884 && isComplete) {
      console.log("-> Entering Block@13:40");
      isComplete = false;
      console.log("--- Checksum for Block@13:40 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
      console.log("<- Exiting Block@13:40");
    }
    console.log("--- Checksum for Block@6:3 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
    console.log("<- Exiting Block@6:3");
  } while (skipCount < 9302.1915 || isComplete);
  console.log(iterations, accumulator, skipCount, isComplete);
  console.log("--- GLOBAL CHECKSUM ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}