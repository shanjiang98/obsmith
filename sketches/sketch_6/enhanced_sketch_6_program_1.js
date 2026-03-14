try {
  // Template 6: Switch Statement
  let choice = 973.2848 % 5;
  let result = 3108.7493;
  switch (choice) {
    case 0:
      result = result + 304.5793;
      break;
    case 1:
      result = result - 3962.2019;
      break;
    case 2:
      result = result * 8104.9423;
      break;
    case 3:
      result = result / 563;
      break;
    default:
      result = 0;
  }
  switch (result % 3) {
    case 0:
      result = result + result;
      break;
    case 1:
      result = result - result;
      break;
  }
  console.log("--- GLOBAL CHECKSUM ---", "choice:", typeof choice === "function" ? "Function:choice" : choice, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}