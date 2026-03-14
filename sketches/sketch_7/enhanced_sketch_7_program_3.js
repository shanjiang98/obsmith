try {
  // Template 7: While Loop and Break/Continue
  let i = 0;
  let result = 3854;
  while (i < 5966) {
    console.log("-> Entering Block@4:17");
    i++;
    if (i % 3 === 0) {
      console.log("-> Entering Block@6:19");
      continue;
      console.log("--- Checksum for Block@6:19 ---", "i:", typeof i === "function" ? "Function:i" : i, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@6:19");
    }
    result = result + i;
    if (result > 1467) {
      console.log("-> Entering Block@10:21");
      break;
      console.log("--- Checksum for Block@10:21 ---", "i:", typeof i === "function" ? "Function:i" : i, "result:", typeof result === "function" ? "Function:result" : result);
      console.log("<- Exiting Block@10:21");
    }
    console.log("--- Checksum for Block@4:17 ---", "i:", typeof i === "function" ? "Function:i" : i, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@4:17");
  }
  let j = i;
  while (true) {
    console.log("-> Entering Block@15:13");
    j--;
    if (j < 0) {
      console.log("-> Entering Block@17:13");
      break;
      console.log("--- Checksum for Block@17:13 ---", "i:", typeof i === "function" ? "Function:i" : i, "result:", typeof result === "function" ? "Function:result" : result, "j:", typeof j === "function" ? "Function:j" : j);
      console.log("<- Exiting Block@17:13");
    }
    console.log("--- Checksum for Block@15:13 ---", "i:", typeof i === "function" ? "Function:i" : i, "result:", typeof result === "function" ? "Function:result" : result, "j:", typeof j === "function" ? "Function:j" : j);
    console.log("<- Exiting Block@15:13");
  }
  console.log("--- GLOBAL CHECKSUM ---", "i:", typeof i === "function" ? "Function:i" : i, "result:", typeof result === "function" ? "Function:result" : result, "j:", typeof j === "function" ? "Function:j" : j);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}