try {
  let x = 4441.035;
  let y = 9681.1843;
  let flag = true;
  if (x > 3540.3842) {
    console.log("-> Entering Block@4:19");
    x = x + 688;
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
  } else if (y <= 5643) {
    console.log("-> Entering Block@11:22");
    x = y - 5427.3092;
    console.log("--- Checksum for Block@11:22 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@11:22");
  }
  let result = x >= y || flag ? x : y;
  console.log("--- GLOBAL CHECKSUM ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}