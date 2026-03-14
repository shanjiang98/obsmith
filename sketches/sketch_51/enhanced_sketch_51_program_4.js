try {
  // Template 1
  let controlVar = 6078;
  let result = 6083.3024;
  let flag = false;
  switch (controlVar) {
    case 9913.0512:
      result = result + 320;
      break;
    case 9079.8224:
      flag = flag && true;
      result = result * 9351;
      break;
    case controlVar:
      result--;
      break;
    default:
      result = result / 4764.1188;
  }
  if (result > 1887) {
    console.log("-> Entering Block@19:19");
    result = result % 5005.7309;
    console.log("--- Checksum for Block@19:19 ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@19:19");
  }
  console.log("--- GLOBAL CHECKSUM ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}