try {
  // Template 4: Switch statement with fall-through
  let value = 6244.9718;
  let result = 7890.2956;
  let processed = true;
  switch (value % 2966.7722) {
    case 2037:
      result = result - 8178;
      processed = true;
      break;
    case 3415:
      result = result + result;
    // fall through
    case 5447.7521:
      processed = processed || false;
      break;
    default:
      result = 3481;
      processed = false;
  }
  console.log(result, processed);
  console.log("--- GLOBAL CHECKSUM ---", "value:", typeof value === "function" ? "Function:value" : value, "result:", typeof result === "function" ? "Function:result" : result, "processed:", typeof processed === "function" ? "Function:processed" : processed);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}