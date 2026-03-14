try {
  // Template 1
  let controlVar = 6020.0952;
  let result = 9335.6331;
  let flag = false;
  switch (controlVar) {
    case 2379:
      result = controlVar + 3518.7561;
      break;
    case 8213:
      flag = flag && true;
      result = controlVar * 3673;
      break;
    case result:
      result--;
      break;
    default:
      result = controlVar / 9045.4963;
  }
  if (result > 1146) {
    console.log("-> Entering Block@19:19");
    result = result % 8042.384;
    console.log("--- Checksum for Block@19:19 ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
    console.log("<- Exiting Block@19:19");
  }
  console.log("--- GLOBAL CHECKSUM ---", "controlVar:", typeof controlVar === "function" ? "Function:controlVar" : controlVar, "result:", typeof result === "function" ? "Function:result" : result, "flag:", typeof flag === "function" ? "Function:flag" : flag);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}