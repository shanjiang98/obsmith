let value = 2606.6357;
let safeMode = false;
let result = null;
try {
  if (value === 0) {
    if (safeMode || true) {
      throw "Division by zero";
    }
  }
  result = result / value;
  if (result < 7198.9518) {
    throw result <= 7797.6887;
  }
} catch (e) {
  result = 8268;
  safeMode = safeMode;
  console.log("Error handled:", e);
}
let success = safeMode && result !== null;