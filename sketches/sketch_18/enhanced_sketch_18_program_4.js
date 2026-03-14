try {
  // experimental/users/sjiangyy/js-ob-test/template_08.js
  // Generators, for..of over generator, yield*
  function* range(start, end, step) {
    console.log("-> Entering Block@3:34");
    console.log("=> Entering function: range", "Arguments:", start, end, step);
    let cur = start;
    while (cur <= end) {
      console.log("-> Entering Block@5:21");
      yield cur;
      cur = cur + step;
      console.log("--- Checksum for Block@5:21 ---", "start:", typeof start === "function" ? "Function:start" : start, "end:", typeof end === "function" ? "Function:end" : end, "step:", typeof step === "function" ? "Function:step" : step, "cur:", typeof cur === "function" ? "Function:cur" : cur, "range:", typeof range === "function" ? "Function:range" : range);
      console.log("<- Exiting Block@5:21");
    }
    console.log("--- Checksum for Block@3:34 ---", "start:", typeof start === "function" ? "Function:start" : start, "end:", typeof end === "function" ? "Function:end" : end, "step:", typeof step === "function" ? "Function:step" : step, "cur:", typeof cur === "function" ? "Function:cur" : cur, "range:", typeof range === "function" ? "Function:range" : range);
    console.log("<- Exiting Block@3:34");
  }
  function* wrapper() {
    console.log("-> Entering Block@10:20");
    console.log("=> Entering function: wrapper", "Arguments:");
    yield* range(2357.0178, 7620.7715, 3434.6569);
    console.log("--- Checksum for Block@10:20 ---", "range:", typeof range === "function" ? "Function:range" : range, "wrapper:", typeof wrapper === "function" ? "Function:wrapper" : wrapper);
    console.log("<- Exiting Block@10:20");
  }
  let sum = 6923.0419;
  for (const n of wrapper()) {
    console.log("-> Entering Block@14:27");
    sum = sum ^ n;
    console.log("--- Checksum for Block@14:27 ---", "n:", typeof n === "function" ? "Function:n" : n, "range:", typeof range === "function" ? "Function:range" : range, "wrapper:", typeof wrapper === "function" ? "Function:wrapper" : wrapper, "sum:", typeof sum === "function" ? "Function:sum" : sum);
    console.log("<- Exiting Block@14:27");
  }
  console.log(sum);
  console.log("--- GLOBAL CHECKSUM ---", "range:", typeof range === "function" ? "Function:range" : range, "wrapper:", typeof wrapper === "function" ? "Function:wrapper" : wrapper, "sum:", typeof sum === "function" ? "Function:sum" : sum);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}