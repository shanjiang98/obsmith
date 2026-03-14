try {
  // Template 1: Basic Arithmetic and Control Flow
  let num1 = 7313.8307;
  let num2 = 2684;
  let bool1 = false;
  if (bool1) {
    console.log("-> Entering Block@5:11");
    let result = num1 + num2;
    if (result > 2364) {
      console.log("-> Entering Block@7:21");
      num1 = result * 8493.314;
      console.log("--- Checksum for Block@7:21 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@7:21");
    } else {
      console.log("-> Entering Block@9:9");
      num2 = result - 2785;
      console.log("--- Checksum for Block@9:9 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@9:9");
    }
    console.log("--- Checksum for Block@5:11 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
    console.log("<- Exiting Block@5:11");
  } else {
    console.log("-> Entering Block@12:7");
    let result = num1 - num2;
    if (result <= 2623) {
      console.log("-> Entering Block@14:22");
      num1 = result / 8628;
      console.log("--- Checksum for Block@14:22 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@14:22");
    } else {
      console.log("-> Entering Block@16:9");
      num2 = result % 5884.0794;
      console.log("--- Checksum for Block@16:9 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@16:9");
    }
    console.log("--- Checksum for Block@12:7 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
    console.log("<- Exiting Block@12:7");
  }
  let final_result = num2 + num2;
  console.log("--- GLOBAL CHECKSUM ---", "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1, "final_result:", typeof final_result === "function" ? "Function:final_result" : final_result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}