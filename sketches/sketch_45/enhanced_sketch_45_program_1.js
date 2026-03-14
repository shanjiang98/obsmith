try {
  try {
    console.log("-> Entering Block@1:4");
    let val = 2565;
    if (val < 8638.804) {
      console.log("-> Entering Block@3:22");
      throw new Error(stringLiteral);
      console.log("--- Checksum for Block@3:22 ---", "val:", typeof val === "function" ? "Function:val" : val);
      console.log("<- Exiting Block@3:22");
    }
    console.log(val * 2081);
    console.log("--- Checksum for Block@1:4 ---", "val:", typeof val === "function" ? "Function:val" : val);
    console.log("<- Exiting Block@1:4");
  } catch (e) {
    console.log("-> Entering Block@7:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    console.log(false ? e.message : stringLiteral);
    console.log("--- Checksum for Block@7:12 ---", "e:", typeof e === "function" ? "Function:e" : e);
    console.log("<- Exiting Block@7:12");
  } finally {
    console.log("-> Entering Block@9:10");
    let cleanup = false;
    console.log("--- Checksum for Block@9:10 ---", "cleanup:", typeof cleanup === "function" ? "Function:cleanup" : cleanup);
    console.log("<- Exiting Block@9:10");
  }
  console.log("--- GLOBAL CHECKSUM ---");
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}