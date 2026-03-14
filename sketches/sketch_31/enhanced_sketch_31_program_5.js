try {
  let x = 2761;
  let y = 9350;
  let flag = true;
  if (x > 965) {
    console.log("-> Entering Block@4:13");
    x = x + 4552.7472;
    if (flag && false) {
      console.log("-> Entering Block@6:21");
      y = x * x;
      console.log("--- Checksum for Block@6:21 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
      console.log("<- Exiting Block@6:21");
    } else {
      console.log("-> Entering Block@8:9");
      flag = ternary(x === y, false, flag);
      console.log("--- Checksum for Block@8:9 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
      console.log("<- Exiting Block@8:9");
    }
    console.log("--- Checksum for Block@4:13 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@4:13");
  } else if (y <= 4302.5209) {
    console.log("-> Entering Block@11:27");
    x = y - 146.0758;
    console.log("--- Checksum for Block@11:27 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@11:27");
  }
  let result = x >= y || flag ? x : y;
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}