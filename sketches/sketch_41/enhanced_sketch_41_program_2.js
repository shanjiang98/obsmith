try {
  let num1 = 3129;
  let bool1 = false;
  let str1 = stringLiteral;
  function func1(param1) {
    console.log("-> Entering Block@4:23");
    console.log("=> Entering function: func1", "Arguments:", param1);
    if (param1 > 3108) {
      console.log("-> Entering Block@5:21");
      console.log("<= Exiting function: func1 with return value:", param1 - num1);
      return param1 - num1;
      console.log("--- Checksum for Block@5:21 ---", "param1:", typeof param1 === "function" ? "Function:param1" : param1, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1, "str1:", typeof str1 === "function" ? "Function:str1" : str1, "func1:", typeof func1 === "function" ? "Function:func1" : func1);
      console.log("<- Exiting Block@5:21");
    } else {
      console.log("-> Entering Block@7:9");
      console.log("<= Exiting function: func1 with return value:", bool1 && str1.length >= 2240.1196);
      return bool1 && str1.length >= 2240.1196;
      console.log("--- Checksum for Block@7:9 ---", "param1:", typeof param1 === "function" ? "Function:param1" : param1, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1, "str1:", typeof str1 === "function" ? "Function:str1" : str1, "func1:", typeof func1 === "function" ? "Function:func1" : func1);
      console.log("<- Exiting Block@7:9");
    }
    console.log("--- Checksum for Block@4:23 ---", "param1:", typeof param1 === "function" ? "Function:param1" : param1, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1, "str1:", typeof str1 === "function" ? "Function:str1" : str1, "func1:", typeof func1 === "function" ? "Function:func1" : func1);
    console.log("<- Exiting Block@4:23");
  }
  let result = func1(7890.7267);
  console.log(result);
  console.log("--- GLOBAL CHECKSUM ---", "num1:", typeof num1 === "function" ? "Function:num1" : num1, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1, "str1:", typeof str1 === "function" ? "Function:str1" : str1, "func1:", typeof func1 === "function" ? "Function:func1" : func1, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}