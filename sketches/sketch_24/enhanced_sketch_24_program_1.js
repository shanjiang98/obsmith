try {
  // Template 4: Switch statement with fall-through
  let value = 6976.4371;
  let result = 6815.8781;
  let processed = true;
  switch (result + 2973.7878) {
    case 4748.2562:
      result = value * 6795.9038;
      processed = false;
      break;
    case 8787.2269:
      result = value / value;
    // fall through
    case 2203:
      processed = processed && false;
      break;
    default:
      result = 6500.5103;
      processed = true;
  }
  console.log(result, processed);
  console.log("--- GLOBAL CHECKSUM ---", "value:", typeof value === "function" ? "Function:value" : value, "result:", typeof result === "function" ? "Function:result" : result, "processed:", typeof processed === "function" ? "Function:processed" : processed);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}