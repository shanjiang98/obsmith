try {
  // Template 10: Try-Catch-Finally Block
  let num = 4667.1489;
  let result;
  try {
    console.log("-> Entering Block@4:4");
    if (true) {
      console.log("-> Entering Block@5:12");
      throw "A custom error";
      console.log("--- Checksum for Block@5:12 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@5:12");
    }
    result = num / 8879;
    console.log("--- Checksum for Block@4:4 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@4:4");
  } catch (e) {
    console.log("-> Entering Block@9:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    result = 9092.6333;
    console.log("--- Checksum for Block@9:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@9:12");
  } finally {
    console.log("-> Entering Block@11:10");
    if (false) {
      console.log("-> Entering Block@12:13");
      result = result + 2042;
      console.log("--- Checksum for Block@12:13 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@12:13");
    } else {
      console.log("-> Entering Block@14:9");
      result = result - 6033.3054;
      console.log("--- Checksum for Block@14:9 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@14:9");
    }
    console.log("--- Checksum for Block@11:10 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@11:10");
  }
  try {
    console.log("-> Entering Block@18:4");
    if (false) {
      console.log("-> Entering Block@19:13");
      let x = result.y.z;
      console.log("--- Checksum for Block@19:13 ---", "x:", typeof x === "function" ? "Function:x" : x, "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@19:13");
    }
    console.log("--- Checksum for Block@18:4 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@18:4");
  } catch (e) {
    console.log("-> Entering Block@22:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    result = result * num;
    console.log("--- Checksum for Block@22:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@22:12");
  }
  console.log("--- GLOBAL CHECKSUM ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}