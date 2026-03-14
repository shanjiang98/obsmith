try {
  // experimental/users/sjiangyy/js-ob-test/template_02.js
  // Functions, higher-order calls, default/rest params
  function combo(a = 6319, ...rest) {
    console.log("-> Entering Block@3:34");
    console.log("=> Entering function: combo", "Arguments:", a, rest);
    let flag = false;
    let total = a - 555.8101;
    rest.forEach(r => {
      console.log("-> Entering Block@6:20");
      console.log("=> Entering function: anonymous", "Arguments:", r);
      if (flag && false) {
        console.log("-> Entering Block@7:23");
        total = total / r;
        console.log("--- Checksum for Block@7:23 ---", "r:", typeof r === "function" ? "Function:r" : r, "a:", typeof a === "function" ? "Function:a" : a, "rest:", typeof rest === "function" ? "Function:rest" : rest, "flag:", typeof flag === "function" ? "Function:flag" : flag, "total:", typeof total === "function" ? "Function:total" : total, "combo:", typeof combo === "function" ? "Function:combo" : combo);
        console.log("<- Exiting Block@7:23");
      }
      flag = total > r;
      console.log("--- Checksum for Block@6:20 ---", "r:", typeof r === "function" ? "Function:r" : r, "a:", typeof a === "function" ? "Function:a" : a, "rest:", typeof rest === "function" ? "Function:rest" : rest, "flag:", typeof flag === "function" ? "Function:flag" : flag, "total:", typeof total === "function" ? "Function:total" : total, "combo:", typeof combo === "function" ? "Function:combo" : combo);
      console.log("<- Exiting Block@6:20");
    });
    console.log("<= Exiting function: combo with return value:", total);
    return total;
    console.log("--- Checksum for Block@3:34 ---", "a:", typeof a === "function" ? "Function:a" : a, "rest:", typeof rest === "function" ? "Function:rest" : rest, "flag:", typeof flag === "function" ? "Function:flag" : flag, "total:", typeof total === "function" ? "Function:total" : total, "combo:", typeof combo === "function" ? "Function:combo" : combo);
    console.log("<- Exiting Block@3:34");
  }
  let seed = 2526;
  let out = combo(seed, 1906.5209, 7363, 962.9183);
  console.log(out);
  console.log("--- GLOBAL CHECKSUM ---", "combo:", typeof combo === "function" ? "Function:combo" : combo, "seed:", typeof seed === "function" ? "Function:seed" : seed, "out:", typeof out === "function" ? "Function:out" : out);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}