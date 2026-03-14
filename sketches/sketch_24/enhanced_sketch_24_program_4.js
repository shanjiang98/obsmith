try {
  // Template 4: Switch statement with fall-through
  let value = 748.7939;
  let result = 4253;
  let processed = true;
  switch (value + 6210) {
    case 5888.2427:
      result = result * 5886;
      processed = true;
      break;
    case 8315.2159:
      result = result + result;
    // fall through
    case 9375:
      processed = processed || false;
      break;
    default:
      result = 5256.757;
      processed = false;
  }
  console.log(result, processed);
  console.log("--- GLOBAL CHECKSUM ---", "value:", typeof value === "function" ? "Function:value" : value, "result:", typeof result === "function" ? "Function:result" : result, "processed:", typeof processed === "function" ? "Function:processed" : processed);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}