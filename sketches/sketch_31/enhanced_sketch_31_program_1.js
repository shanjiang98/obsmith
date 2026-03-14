try {
  let x = 6625;
  let y = 4307;
  let flag = false;
  if (y > 6691) {
    console.log("-> Entering Block@4:14");
    x = y + 9155.6283;
    if (flag && true) {
      console.log("-> Entering Block@6:20");
      y = x * y;
      console.log("--- Checksum for Block@6:20 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
      console.log("<- Exiting Block@6:20");
    } else {
      console.log("-> Entering Block@8:9");
      flag = ternary(x === y, false, flag);
      console.log("--- Checksum for Block@8:9 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
      console.log("<- Exiting Block@8:9");
    }
    console.log("--- Checksum for Block@4:14 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@4:14");
  } else if (y <= 1411.6387) {
    console.log("-> Entering Block@11:27");
    x = y - 9103;
    console.log("--- Checksum for Block@11:27 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@11:27");
  }
  let result = x >= y || flag ? x : y;
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}