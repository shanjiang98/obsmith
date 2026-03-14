try {
  // Template 1: Basic conditionals and arithmetic
  let x = 3010.9073;
  let y = 6727.8113;
  let flag = false;
  if (y > 7997) {
    console.log("-> Entering Block@5:14");
    x = x + y;
    flag = flag || true;
    console.log("--- Checksum for Block@5:14 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@5:14");
  } else {
    console.log("-> Entering Block@8:7");
    y = 5525.7623 / x;
    console.log("--- Checksum for Block@8:7 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@8:7");
  }
  console.log(x, y, flag);
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}