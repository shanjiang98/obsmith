try {
  // Template 1: Basic Arithmetic and Control Flow
  let num1 = 8334;
  let num2 = 2007;
  let bool1 = true;
  if (bool1) {
    console.log("-> Entering Block@5:11");
    let result = num1 + num2;
    if (result > 1435) {
      console.log("-> Entering Block@7:21");
      num1 = result * 6757.9819;
      console.log("--- Checksum for Block@7:21 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@7:21");
    } else {
      console.log("-> Entering Block@9:9");
      num2 = result - 8181;
      console.log("--- Checksum for Block@9:9 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@9:9");
    }
    console.log("--- Checksum for Block@5:11 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
    console.log("<- Exiting Block@5:11");
  } else {
    console.log("-> Entering Block@12:7");
    let result = num1 - num2;
    if (result <= 4664) {
      console.log("-> Entering Block@14:22");
      num1 = result / 2768.1394;
      console.log("--- Checksum for Block@14:22 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@14:22");
    } else {
      console.log("-> Entering Block@16:9");
      num2 = result % 9476.5121;
      console.log("--- Checksum for Block@16:9 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
      console.log("<- Exiting Block@16:9");
    }
    console.log("--- Checksum for Block@12:7 ---", "result:", typeof result === "function" ? "Function:result" : result, "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1);
    console.log("<- Exiting Block@12:7");
  }
  let final_result = num2 + num1;
  console.log("--- GLOBAL CHECKSUM ---", "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "bool1:", typeof bool1 === "function" ? "Function:bool1" : bool1, "final_result:", typeof final_result === "function" ? "Function:final_result" : final_result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}