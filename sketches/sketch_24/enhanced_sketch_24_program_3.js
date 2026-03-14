try {
  // Template 4: Switch statement with fall-through
  let value = 7801;
  let result = 4546.4342;
  let processed = false;
  switch (result % 1402) {
    case 5172.0146:
      result = value * 8584;
      processed = true;
      break;
    case 3453.6534:
      result = value + result;
    // fall through
    case 5525.0643:
      processed = processed || false;
      break;
    default:
      result = 711;
      processed = false;
  }
  console.log(result, processed);
  console.log("--- GLOBAL CHECKSUM ---", "value:", typeof value === "function" ? "Function:value" : value, "result:", typeof result === "function" ? "Function:result" : result, "processed:", typeof processed === "function" ? "Function:processed" : processed);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}