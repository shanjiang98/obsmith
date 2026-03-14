try {
  // Template 8: Ternary operators and short-circuit evaluation
  let a = 5989;
  let b = 1874;
  let c = true;
  let result1 = b > 5214.0832 ? b + 222 : 5293 / a;
  let result2 = c || true ? 2417 : b + a;
  c = a <= b || 5570 === 8339.12;
  let shortCircuit = c && a - 5086;
  console.log(result1, result2, c, shortCircuit);
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "result1:", typeof result1 === "function" ? "Function:result1" : result1, "result2:", typeof result2 === "function" ? "Function:result2" : result2, "shortCircuit:", typeof shortCircuit === "function" ? "Function:shortCircuit" : shortCircuit);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}