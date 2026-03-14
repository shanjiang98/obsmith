try {
  // Template 8: Ternary operators and short-circuit evaluation
  let a = 8735.3779;
  let b = 7369.4608;
  let c = false;
  let result1 = a > 6983 ? a + 1377 : 7786 - a;
  let result2 = c && false ? 6606 : b + a;
  c = a <= b || 2030 === 93.5299;
  let shortCircuit = c && b + 8058.5169;
  console.log(result1, result2, c, shortCircuit);
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2, "shortCircuit:", typeof shortCircuit === "function" ? "Function:shortCircuit" : shortCircuit);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}