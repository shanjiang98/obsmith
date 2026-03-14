try {
  // Template 5: Function with closures
  let globalVar = 4888.0872;
  let globalFlag = false;
  function outer(param1, param2) {
    console.log("-> Entering Block@4:31");
    console.log("=> Entering function: outer", "Arguments:", param1, param2);
    let local = 8101.3815 * globalVar;
    let innerFlag = false;
    function inner() {
      console.log("-> Entering Block@7:19");
      console.log("=> Entering function: inner", "Arguments:");
      if (globalVar <= globalVar && globalFlag) {
        console.log("-> Entering Block@8:46");
        local = globalVar + 3493.2723;
        globalVar = globalVar * globalVar;
        console.log("--- Checksum for Block@8:46 ---", "param1:", typeof param1 === "function" ? "Function:param1" : param1, "param2:", typeof param2 === "function" ? "Function:param2" : param2, "local:", typeof local === "function" ? "Function:local" : local, "innerFlag:", typeof innerFlag === "function" ? "Function:innerFlag" : innerFlag, "inner:", typeof inner === "function" ? "Function:inner" : inner, "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar, "globalFlag:", typeof globalFlag === "function" ? "Function:globalFlag" : globalFlag, "outer:", typeof outer === "function" ? "Function:outer" : outer);
        console.log("<- Exiting Block@8:46");
      }
      console.log("<= Exiting function: outer with return value:", innerFlag && globalFlag);
      return innerFlag && globalFlag;
      console.log("--- Checksum for Block@7:19 ---", "param1:", typeof param1 === "function" ? "Function:param1" : param1, "param2:", typeof param2 === "function" ? "Function:param2" : param2, "local:", typeof local === "function" ? "Function:local" : local, "innerFlag:", typeof innerFlag === "function" ? "Function:innerFlag" : innerFlag, "inner:", typeof inner === "function" ? "Function:inner" : inner, "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar, "globalFlag:", typeof globalFlag === "function" ? "Function:globalFlag" : globalFlag, "outer:", typeof outer === "function" ? "Function:outer" : outer);
      console.log("<- Exiting Block@7:19");
    }
    console.log("<= Exiting function: outer with return value:", inner());
    return inner();
    console.log("--- Checksum for Block@4:31 ---", "param1:", typeof param1 === "function" ? "Function:param1" : param1, "param2:", typeof param2 === "function" ? "Function:param2" : param2, "local:", typeof local === "function" ? "Function:local" : local, "innerFlag:", typeof innerFlag === "function" ? "Function:innerFlag" : innerFlag, "inner:", typeof inner === "function" ? "Function:inner" : inner, "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar, "globalFlag:", typeof globalFlag === "function" ? "Function:globalFlag" : globalFlag, "outer:", typeof outer === "function" ? "Function:outer" : outer);
    console.log("<- Exiting Block@4:31");
  }
  let result = outer(1551, true);
  console.log(result, globalVar, globalFlag);
  console.log("--- GLOBAL CHECKSUM ---", "globalVar:", typeof globalVar === "function" ? "Function:globalVar" : globalVar, "globalFlag:", typeof globalFlag === "function" ? "Function:globalFlag" : globalFlag, "outer:", typeof outer === "function" ? "Function:outer" : outer, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}