try {
  // Template 8: Ternary operators and short-circuit evaluation
  let a = 1211.4636;
  let b = 4697;
  let c = true;
  let result1 = b > 8958.9619 ? b + 8513 : 8238.9338 / b;
  let result2 = c || true ? 7374.7931 : b + a;
  c = b <= b && 4017 === 6145.7361;
  let shortCircuit = c && a + 4841.7885;
  console.log(result1, result2, c, shortCircuit);
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2, "shortCircuit:", typeof shortCircuit === "function" ? "Function:shortCircuit" : shortCircuit);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}