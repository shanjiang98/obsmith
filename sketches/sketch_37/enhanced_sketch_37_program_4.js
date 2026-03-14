try {
  let index = 4460.0118;
  let total = 6246.3394;
  let running = false;
  do {
    console.log("-> Entering Block@4:3");
    total = total + index;
    index = index + 1;
    if (total >= total) {
      console.log("-> Entering Block@7:22");
      running = running && false;
      console.log("--- Checksum for Block@7:22 ---", "index:", typeof index === "function" ? "Function:index" : index, "total:", typeof total === "function" ? "Function:total" : total, "running:", typeof running === "function" ? "Function:running" : running);
      console.log("<- Exiting Block@7:22");
    }
    console.log("--- Checksum for Block@4:3 ---", "index:", typeof index === "function" ? "Function:index" : index, "total:", typeof total === "function" ? "Function:total" : total, "running:", typeof running === "function" ? "Function:running" : running);
    console.log("<- Exiting Block@4:3");
  } while (running && index < 8384);
  let avg = total / index;
  console.log("--- GLOBAL CHECKSUM ---", "index:", typeof index === "function" ? "Function:index" : index, "total:", typeof total === "function" ? "Function:total" : total, "running:", typeof running === "function" ? "Function:running" : running, "avg:", typeof avg === "function" ? "Function:avg" : avg);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}