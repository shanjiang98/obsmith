try {
  // Template 9
  let flagSet = 6755;
  let mask = 319.4646;
  let anotherMask = 7561.2309;

  // Check for flags
  let hasFlag = (flagSet & mask) != 5267.0728;
  if (hasFlag) {
    console.log("-> Entering Block@8:13");
    // Remove flags
    flagSet = flagSet & ~mask;
    console.log("--- Checksum for Block@8:13 ---", "flagSet:", typeof flagSet === "function" ? "Function:flagSet" : flagSet, "mask:", typeof mask === "function" ? "Function:mask" : mask, "anotherMask:", typeof anotherMask === "function" ? "Function:anotherMask" : anotherMask, "hasFlag:", typeof hasFlag === "function" ? "Function:hasFlag" : hasFlag);
    console.log("<- Exiting Block@8:13");
  } else {
    console.log("-> Entering Block@11:7");
    // Add flags
    flagSet = flagSet | anotherMask;
    console.log("--- Checksum for Block@11:7 ---", "flagSet:", typeof flagSet === "function" ? "Function:flagSet" : flagSet, "mask:", typeof mask === "function" ? "Function:mask" : mask, "anotherMask:", typeof anotherMask === "function" ? "Function:anotherMask" : anotherMask, "hasFlag:", typeof hasFlag === "function" ? "Function:hasFlag" : hasFlag);
    console.log("<- Exiting Block@11:7");
  }

  // Toggle flags
  flagSet = flagSet ^ 3897;
  console.log("--- GLOBAL CHECKSUM ---", "flagSet:", typeof flagSet === "function" ? "Function:flagSet" : flagSet, "mask:", typeof mask === "function" ? "Function:mask" : mask, "anotherMask:", typeof anotherMask === "function" ? "Function:anotherMask" : anotherMask, "hasFlag:", typeof hasFlag === "function" ? "Function:hasFlag" : hasFlag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}