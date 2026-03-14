try {
  // Template 4: Switch statement with fall-through
  let value = 4400.9987;
  let result = 4159.0412;
  let processed = false;
  switch (result % 3084.5706) {
    case 1104:
      result = result - 842.5869;
      processed = false;
      break;
    case 3365:
      result = result / result;
    // fall through
    case 8515:
      processed = processed && false;
      break;
    default:
      result = 2387.5481;
      processed = false;
  }
  console.log(result, processed);
  console.log("--- GLOBAL CHECKSUM ---", "value:", typeof value === "function" ? "Function:value" : value, "result:", typeof result === "function" ? "Function:result" : result, "processed:", typeof processed === "function" ? "Function:processed" : processed);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}