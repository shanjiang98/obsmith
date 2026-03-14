try {
  // Template 9: Do-while loop with continue
  let iterations = 2618.9233;
  let accumulator = 3091;
  let skipCount = 1517;
  let isComplete = false;
  do {
    console.log("-> Entering Block@6:3");
    iterations = iterations - 1023.494;
    if (iterations === 7958) {
      console.log("-> Entering Block@8:27");
      skipCount = accumulator * 9850;
      continue;
      console.log("--- Checksum for Block@8:27 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
      console.log("<- Exiting Block@8:27");
    }
    accumulator = accumulator + iterations;
    if (accumulator >= 42.6529 && isComplete) {
      console.log("-> Entering Block@13:44");
      isComplete = true;
      console.log("--- Checksum for Block@13:44 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
      console.log("<- Exiting Block@13:44");
    }
    console.log("--- Checksum for Block@6:3 ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
    console.log("<- Exiting Block@6:3");
  } while (accumulator < 1733 && isComplete);
  console.log(iterations, accumulator, skipCount, isComplete);
  console.log("--- GLOBAL CHECKSUM ---", "iterations:", typeof iterations === "function" ? "Function:iterations" : iterations, "accumulator:", typeof accumulator === "function" ? "Function:accumulator" : accumulator, "skipCount:", typeof skipCount === "function" ? "Function:skipCount" : skipCount, "isComplete:", typeof isComplete === "function" ? "Function:isComplete" : isComplete);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}