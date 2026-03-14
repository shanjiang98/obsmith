try {
  let funcArray = [() => {
    console.log("=> Entering function: anonymous", "Arguments:");
    console.log("<= Exiting function: anonymous with return value:", 1299.249);
    return 1299.249;
  }, () => {
    console.log("=> Entering function: anonymous", "Arguments:");
    console.log("<= Exiting function: anonymous with return value:", true);
    return true;
  }];
  for (let fn of funcArray) {
    console.log("-> Entering Block@2:26");
    let res = fn();
    if (typeof res === 'number') {
      console.log("-> Entering Block@4:31");
      res = res / 0;
      console.log("--- Checksum for Block@4:31 ---", "res:", typeof res === "function" ? "Function:res" : res, "fn:", typeof fn === "function" ? "Function:fn" : fn, "funcArray:", typeof funcArray === "function" ? "Function:funcArray" : funcArray);
      console.log("<- Exiting Block@4:31");
    } else {
      console.log("-> Entering Block@6:9");
      res = !res;
      console.log("--- Checksum for Block@6:9 ---", "res:", typeof res === "function" ? "Function:res" : res, "fn:", typeof fn === "function" ? "Function:fn" : fn, "funcArray:", typeof funcArray === "function" ? "Function:funcArray" : funcArray);
      console.log("<- Exiting Block@6:9");
    }
    console.log(res);
    console.log("--- Checksum for Block@2:26 ---", "res:", typeof res === "function" ? "Function:res" : res, "fn:", typeof fn === "function" ? "Function:fn" : fn, "funcArray:", typeof funcArray === "function" ? "Function:funcArray" : funcArray);
    console.log("<- Exiting Block@2:26");
  }
  console.log("--- GLOBAL CHECKSUM ---", "funcArray:", typeof funcArray === "function" ? "Function:funcArray" : funcArray);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}