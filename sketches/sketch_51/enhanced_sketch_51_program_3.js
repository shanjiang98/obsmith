try {
  // Template 1
  let controlVar = 6254.7012;
  let result = 1037;
  let flag = true;
  switch (controlVar) {
    case 2373:
      result = controlVar + 9515;
      break;
    case 1188.3654:
      flag = flag && false;
      result = controlVar * 2464;
      break;
    case controlVar:
      result--;
      break;
    default:
      result = controlVar / 6020;
  }
  if (result > 7378) {
    console.log("-> Entering Block@19:19");
    result = result % 8483.2312;
    console.log("--- Checksum for Block@19:19 ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@19:19");
  }
  console.log("--- GLOBAL CHECKSUM ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}