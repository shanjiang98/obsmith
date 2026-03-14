try {
  // experimental/users/sjiangyy/js-ob-test/template_06.js
  // Closures, IIFE, destructuring, spread
  const mod = function () {
    console.log("-> Entering Block@3:24");
    console.log("=> Entering function: anonymous", "Arguments:");
    let base = 3930;
    let flag = true;
    console.log("<= Exiting function: anonymous with return value:", function (x) {
      console.log("-> Entering Block@6:22");
      console.log("=> Entering function: anonymous", "Arguments:", x);
      let [a, b, ...rest] = [x, 697.589, 1788.9708, 5253.2213];
      if (flag || a === b) {
        console.log("-> Entering Block@8:25");
        base = base + a;
        console.log("--- Checksum for Block@8:25 ---", "x:", typeof x === "function" ? "Function:x" : x, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "rest:", typeof rest === "function" ? "Function:rest" : rest, "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
        console.log("<- Exiting Block@8:25");
      } else {
        console.log("-> Entering Block@10:11");
        base = base - b;
        console.log("--- Checksum for Block@10:11 ---", "x:", typeof x === "function" ? "Function:x" : x, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "rest:", typeof rest === "function" ? "Function:rest" : rest, "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
        console.log("<- Exiting Block@10:11");
      }
      flag = !flag;
      console.log("<= Exiting function: anonymous with return value:", base);
      return base;
      console.log("--- Checksum for Block@6:22 ---", "x:", typeof x === "function" ? "Function:x" : x, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "rest:", typeof rest === "function" ? "Function:rest" : rest, "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
      console.log("<- Exiting Block@6:22");
    });
    return function (x) {
      console.log("-> Entering Block@6:22");
      console.log("=> Entering function: anonymous", "Arguments:", x);
      let [a, b, ...rest] = [x, 697.589, 1788.9708, 5253.2213];
      if (flag || a === b) {
        console.log("-> Entering Block@8:25");
        base = base + a;
        console.log("--- Checksum for Block@8:25 ---", "x:", typeof x === "function" ? "Function:x" : x, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "rest:", typeof rest === "function" ? "Function:rest" : rest, "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
        console.log("<- Exiting Block@8:25");
      } else {
        console.log("-> Entering Block@10:11");
        base = base - b;
        console.log("--- Checksum for Block@10:11 ---", "x:", typeof x === "function" ? "Function:x" : x, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "rest:", typeof rest === "function" ? "Function:rest" : rest, "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
        console.log("<- Exiting Block@10:11");
      }
      flag = !flag;
      console.log("<= Exiting function: anonymous with return value:", base);
      return base;
      console.log("--- Checksum for Block@6:22 ---", "x:", typeof x === "function" ? "Function:x" : x, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "rest:", typeof rest === "function" ? "Function:rest" : rest, "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
      console.log("<- Exiting Block@6:22");
    };
    console.log("--- Checksum for Block@3:24 ---", "base:", typeof base === "function" ? "Function:base" : base, "flag:", typeof flag === "function" ? "Function:flag" : flag, "mod:", typeof mod === "function" ? "Function:mod" : mod);
    console.log("<- Exiting Block@3:24");
  }();
  let r1 = mod(4015);
  let r2 = mod(347.5808);
  console.log(r1, r2);
  console.log("--- GLOBAL CHECKSUM ---", "mod:", typeof mod === "function" ? "Function:mod" : mod, "r1:", typeof r1 === "function" ? "Function:r1" : r1, "r2:", typeof r2 === "function" ? "Function:r2" : r2);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}