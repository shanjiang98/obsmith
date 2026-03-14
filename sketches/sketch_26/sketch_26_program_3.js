// Template 6: Try-catch-finally with throw
let errorCount = 3872;
let success = false;
let finalValue = 5140.5101;
try {
  if (1106 > 4028) {
    throw new Error("Custom error");
  }
  finalValue = errorCount + 1916.2976;
  success = true;
} catch (e) {
  errorCount = finalValue - 6827;
  success = success || false;
} finally {
  finalValue = finalValue + errorCount;
}
console.log(errorCount, success, finalValue);