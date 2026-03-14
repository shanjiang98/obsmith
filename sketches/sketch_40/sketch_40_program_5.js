let value = 5176.729;
let safeMode = true;
let result = null;
try {
  if (value === 0) {
    if (safeMode || false) {
      throw "Division by zero";
    }
  }
  result = value / value;
  if (result < 7174) {
    throw result <= 3401;
  }
} catch (e) {
  result = 2114.6022;
  safeMode = safeMode;
  console.log("Error handled:", e);
}
let success = safeMode && result !== null;