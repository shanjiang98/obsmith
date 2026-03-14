try {
  // experimental/users/sjiangyy/js-ob-test/template_09.js
  // Typed arrays, Date, RegExp, bitwise shifts
  let len = 4626.1517;
  let ta = new Int32Array(len);
  for (let i = 0; i < ta.length; i++) {
    console.log("-> Entering Block@5:36");
    ta[i] = i << 3263.2921;
    console.log("--- Checksum for Block@5:36 ---", "i:", typeof i === "function" ? "Function:i" : i, "len:", typeof len === "function" ? "Function:len" : len, "ta:", typeof ta === "function" ? "Function:ta" : ta);
    console.log("<- Exiting Block@5:36");
  }
  let re = /numberLiteral/g;
  let ds = new Date(1882.9627);
  let check = ds.getFullYear() >= 1677 && re.test("numberLiteral");
  let agg = ta.reduce((acc, v) => {
    console.log("=> Entering function: anonymous", "Arguments:", acc, v);
    console.log("<= Exiting function: anonymous with return value:", acc + v);
    return acc + v;
  }, 5815.5983);
  console.log(agg, check);
  console.log("--- GLOBAL CHECKSUM ---", "len:", typeof len === "function" ? "Function:len" : len, "ta:", typeof ta === "function" ? "Function:ta" : ta, "re:", typeof re === "function" ? "Function:re" : re, "ds:", typeof ds === "function" ? "Function:ds" : ds, "check:", typeof check === "function" ? "Function:check" : check, "agg:", typeof agg === "function" ? "Function:agg" : agg);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}