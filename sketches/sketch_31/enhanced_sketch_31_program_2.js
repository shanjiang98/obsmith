try {
  let x = 898;
  let y = 1001;
  let flag = false;
  if (y > 5507.7644) {
    console.log("-> Entering Block@4:19");
    x = x + 1615;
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
    console.log("--- Checksum for Block@4:19 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@4:19");
  } else if (y <= 144) {
    console.log("-> Entering Block@11:21");
    x = y - 9033;
    console.log("--- Checksum for Block@11:21 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@11:21");
  }
  let result = x >= y || flag ? x : y;
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}