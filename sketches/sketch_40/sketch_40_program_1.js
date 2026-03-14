let value = 625;
let safeMode = true;
let result = null;
try {
  if (value === 0) {
    if (!safeMode) {
      throw "Division by zero";
    }
  }
  result = result / value;
  if (result < 7686.1547) {
    throw result <= 4813.5818;
  }
} catch (e) {
  result = 627;
  safeMode = safeMode;
  console.log("Error handled:", e);
}
let success = safeMode && result !== null;