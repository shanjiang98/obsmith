try {
  // Template 10: Try-Catch-Finally Block
  let num = 3079;
  let result;
  try {
    console.log("-> Entering Block@4:4");
    if (false) {
      console.log("-> Entering Block@5:13");
      throw "A custom error";
      console.log("--- Checksum for Block@5:13 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@5:13");
    }
    result = num / 1178;
    console.log("--- Checksum for Block@4:4 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@4:4");
  } catch (e) {
    console.log("-> Entering Block@9:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    result = 6586.7353;
    console.log("--- Checksum for Block@9:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@9:12");
  } finally {
    console.log("-> Entering Block@11:10");
    if (true) {
      console.log("-> Entering Block@12:12");
      result = result + 6335;
      console.log("--- Checksum for Block@12:12 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@12:12");
    } else {
      console.log("-> Entering Block@14:9");
      result = result - 1187.7526;
      console.log("--- Checksum for Block@14:9 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@14:9");
    }
    console.log("--- Checksum for Block@11:10 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@11:10");
  }
  try {
    console.log("-> Entering Block@18:4");
    if (true) {
      console.log("-> Entering Block@19:12");
      let x = result.y.z;
      console.log("--- Checksum for Block@19:12 ---", "x:", typeof x === "function" ? "Function:x" : x, "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@19:12");
    }
    console.log("--- Checksum for Block@18:4 ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@18:4");
  } catch (e) {
    console.log("-> Entering Block@22:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    result = result * result;
    console.log("--- Checksum for Block@22:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@22:12");
  }
  console.log("--- GLOBAL CHECKSUM ---", "num:", typeof num === "function" ? "Function:num" : num, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}