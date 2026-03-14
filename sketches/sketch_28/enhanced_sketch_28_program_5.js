try {
  // Template 8: Ternary operators and short-circuit evaluation
  let a = 7521;
  let b = 7786;
  let c = true;
  let result1 = a > 7603 ? b + 1817 : 1919.373 / a;
  let result2 = c || true ? 267.4478 : b * a;
  c = b <= a || 3440 === 7561;
  let shortCircuit = c && a + 8306.2436;
  console.log(result1, result2, c, shortCircuit);
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2, "shortCircuit:", typeof shortCircuit === "function" ? "Function:shortCircuit" : shortCircuit);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}