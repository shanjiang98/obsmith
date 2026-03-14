try {
  // Template 1: Basic conditionals and arithmetic
  let x = 9337.6886;
  let y = 1775;
  let flag = true;
  if (x > 9254.7666) {
    console.log("-> Entering Block@5:19");
    x = y + y;
    flag = flag && false;
    console.log("--- Checksum for Block@5:19 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@5:19");
  } else {
    console.log("-> Entering Block@8:7");
    y = 3578 / y;
    console.log("--- Checksum for Block@8:7 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@8:7");
  }
  console.log(x, y, flag);
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}