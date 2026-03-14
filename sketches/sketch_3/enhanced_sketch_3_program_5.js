try {
  // Template 3: Function Calls and Scope
  let global_num = 9534.8148;
  function operate(a, b) {
    console.log("-> Entering Block@3:23");
    console.log("=> Entering function: operate", "Arguments:", a, b);
    let local_num = 3826.1394;
    if (true) {
      console.log("-> Entering Block@5:12");
      console.log("<= Exiting function: operate with return value:", (a + b) * local_num);
      return (a + b) * local_num;
      console.log("--- Checksum for Block@5:12 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "local_num:", typeof local_num === "function" ? "Function:local_num" : local_num, "global_num:", typeof global_num === "function" ? "Function:global_num" : global_num, "operate:", typeof operate === "function" ? "Function:operate" : operate);
      console.log("<- Exiting Block@5:12");
    }
    console.log("<= Exiting function: operate with return value:", (a - b) / local_num);
    return (a - b) / local_num;
    console.log("--- Checksum for Block@3:23 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "local_num:", typeof local_num === "function" ? "Function:local_num" : local_num, "global_num:", typeof global_num === "function" ? "Function:global_num" : global_num, "operate:", typeof operate === "function" ? "Function:operate" : operate);
    console.log("<- Exiting Block@3:23");
  }
  let result1 = operate(161.9995, 8780.5511);
  let result2 = operate(global_num, global_num);
  if (result1 > result2) {
    console.log("-> Entering Block@12:23");
    global_num = result1;
    console.log("--- Checksum for Block@12:23 ---", "global_num:", typeof global_num === "function" ? "Function:global_num" : global_num, "operate:", typeof operate === "function" ? "Function:operate" : operate, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2);
    console.log("<- Exiting Block@12:23");
  } else {
    console.log("-> Entering Block@14:7");
    global_num = result2;
    console.log("--- Checksum for Block@14:7 ---", "global_num:", typeof global_num === "function" ? "Function:global_num" : global_num, "operate:", typeof operate === "function" ? "Function:operate" : operate, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2);
    console.log("<- Exiting Block@14:7");
  }
  console.log("--- GLOBAL CHECKSUM ---", "global_num:", typeof global_num === "function" ? "Function:global_num" : global_num, "operate:", typeof operate === "function" ? "Function:operate" : operate, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}