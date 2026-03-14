try {
  // Template 8: Ternary operators and short-circuit evaluation
  let a = 8359.3212;
  let b = 6488.8973;
  let c = false;
  let result1 = b > 301 ? a * 7517.244 : 7217.8076 - b;
  let result2 = c && true ? 1.1434 : b + b;
  c = b <= b || 8099 === 9874.4223;
  let shortCircuit = c && b + 6341.9815;
  console.log(result1, result2, c, shortCircuit);
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2, "shortCircuit:", typeof shortCircuit === "function" ? "Function:shortCircuit" : shortCircuit);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}