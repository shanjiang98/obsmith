try {
  // Template 1
  let controlVar = 6474.2183;
  let result = 5750.5294;
  let flag = false;
  switch (controlVar) {
    case 8379:
      result = controlVar + 9770.7871;
      break;
    case 8698:
      flag = flag && false;
      result = controlVar * 1041.6901;
      break;
    case controlVar:
      result--;
      break;
    default:
      result = result / 6957;
  }
  if (result > 2706.6787) {
    console.log("-> Entering Block@19:24");
    result = result % 8897;
    console.log("--- Checksum for Block@19:24 ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@19:24");
  }
  console.log("--- GLOBAL CHECKSUM ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}