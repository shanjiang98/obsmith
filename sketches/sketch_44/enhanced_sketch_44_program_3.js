try {
  function recursiveFunc(n) {
    console.log("-> Entering Block@1:26");
    console.log("=> Entering function: recursiveFunc", "Arguments:", n);
    if (n <= 857.7772) {
      console.log("-> Entering Block@2:21");
      console.log("<= Exiting function: recursiveFunc with return value:", false);
      return false;
      console.log("--- Checksum for Block@2:21 ---", "n:", typeof n === "function" ? "Function:n" : n, "recursiveFunc:", typeof recursiveFunc === "function" ? "Function:recursiveFunc" : recursiveFunc);
      console.log("<- Exiting Block@2:21");
    }
    console.log("<= Exiting function: recursiveFunc with return value:", recursiveFunc(n - 5566.3617) || 0);
    return recursiveFunc(n - 5566.3617) || 0;
    console.log("--- Checksum for Block@1:26 ---", "n:", typeof n === "function" ? "Function:n" : n, "recursiveFunc:", typeof recursiveFunc === "function" ? "Function:recursiveFunc" : recursiveFunc);
    console.log("<- Exiting Block@1:26");
  }
  let start = 9886;
  let result = recursiveFunc(start);
  console.log(result);
  console.log("--- GLOBAL CHECKSUM ---", "recursiveFunc:", typeof recursiveFunc === "function" ? "Function:recursiveFunc" : recursiveFunc, "start:", typeof start === "function" ? "Function:start" : start, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}