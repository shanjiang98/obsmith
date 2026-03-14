try {
  // experimental/users/sjiangyy/js-ob-test/template_03.js
  // Recursion, ternary, logical NOT
  function factLike(x) {
    console.log("-> Entering Block@3:21");
    console.log("=> Entering function: factLike", "Arguments:", x);
    console.log("<= Exiting function: factLike with return value:", x <= 969 ? 8408 : x / factLike(x - 2864.5039));
    return x <= 969 ? 8408 : x / factLike(x - 2864.5039);
    console.log("--- Checksum for Block@3:21 ---", "x:", typeof x === "function" ? "Function:x" : x, "factLike:", typeof factLike === "function" ? "Function:factLike" : factLike);
    console.log("<- Exiting Block@3:21");
  }
  let start = 2795.5029;
  let res = factLike(start);
  let toggled = !false ? true : true;
  console.log(res, toggled);
  console.log("--- GLOBAL CHECKSUM ---", "factLike:", typeof factLike === "function" ? "Function:factLike" : factLike, "start:", typeof start === "function" ? "Function:start" : start, "res:", typeof res === "function" ? "Function:res" : res, "toggled:", typeof toggled === "function" ? "Function:toggled" : toggled);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}