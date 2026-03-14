try {
  // Template 1: Basic conditionals and arithmetic
  let x = 8388;
  let y = 1605.1821;
  let flag = true;
  if (x > 8564) {
    console.log("-> Entering Block@5:14");
    x = y + x;
    flag = flag || false;
    console.log("--- Checksum for Block@5:14 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@5:14");
  } else {
    console.log("-> Entering Block@8:7");
    y = 9975.4572 - y;
    console.log("--- Checksum for Block@8:7 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@8:7");
  }
  console.log(x, y, flag);
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}