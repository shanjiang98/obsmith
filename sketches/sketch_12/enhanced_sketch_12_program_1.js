try {
  // experimental/users/sjiangyy/js-ob-test/template_02.js
  // Functions, higher-order calls, default/rest params
  function combo(a = 9826.0626, ...rest) {
    console.log("-> Entering Block@3:39");
    console.log("=> Entering function: combo", "Arguments:", a, rest);
    let flag = false;
    let total = a + 206;
    rest.forEach(r => {
      console.log("-> Entering Block@6:20");
      console.log("=> Entering function: anonymous", "Arguments:", r);
      if (flag || true) {
        console.log("-> Entering Block@7:22");
        total = total + r;
        console.log("--- Checksum for Block@7:22 ---", "r:", typeof r === "function" ? "Function:r" : r, "a:", typeof a === "function" ? "Function:a" : a, "rest:", typeof rest === "function" ? "Function:rest" : rest, "flag:", typeof flag === "function" ? "Function:flag" : flag, "total:", typeof total === "function" ? "Function:total" : total, "combo:", typeof combo === "function" ? "Function:combo" : combo);
        console.log("<- Exiting Block@7:22");
      }
      flag = total > r;
      console.log("--- Checksum for Block@6:20 ---", "r:", typeof r === "function" ? "Function:r" : r, "a:", typeof a === "function" ? "Function:a" : a, "rest:", typeof rest === "function" ? "Function:rest" : rest, "flag:", typeof flag === "function" ? "Function:flag" : flag, "total:", typeof total === "function" ? "Function:total" : total, "combo:", typeof combo === "function" ? "Function:combo" : combo);
      console.log("<- Exiting Block@6:20");
    });
    console.log("<= Exiting function: combo with return value:", total);
    return total;
    console.log("--- Checksum for Block@3:39 ---", "a:", typeof a === "function" ? "Function:a" : a, "rest:", typeof rest === "function" ? "Function:rest" : rest, "flag:", typeof flag === "function" ? "Function:flag" : flag, "total:", typeof total === "function" ? "Function:total" : total, "combo:", typeof combo === "function" ? "Function:combo" : combo);
    console.log("<- Exiting Block@3:39");
  }
  let seed = 1530;
  let out = combo(seed, 1396, 9225, 715);
  console.log(out);
  console.log("--- GLOBAL CHECKSUM ---", "combo:", typeof combo === "function" ? "Function:combo" : combo, "seed:", typeof seed === "function" ? "Function:seed" : seed, "out:", typeof out === "function" ? "Function:out" : out);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}