try {
  // --- Injected for determinism ---
  const __timeout_logs = [];
  function pseudoSetTimeout(callback, delay) {
    console.log("-> Entering Block@4:43");
    console.log("=> Entering function: pseudoSetTimeout", "Arguments:", callback, delay);
    __timeout_logs.push(delay);
    callback();
    console.log("--- Checksum for Block@4:43 ---", "callback:", typeof callback === "function" ? "Function:callback" : callback, "delay:", typeof delay === "function" ? "Function:delay" : delay, "__timeout_logs:", typeof __timeout_logs === "function" ? "Function:__timeout_logs" : __timeout_logs, "pseudoSetTimeout:", typeof pseudoSetTimeout === "function" ? "Function:pseudoSetTimeout" : pseudoSetTimeout);
    console.log("<- Exiting Block@4:43");
  }
  // --- End of injection ---
  // experimental/users/sjiangyy/js-ob-test/template_07.js
  // Async/Await, Promises, microtasks
  async function asyncCalc(x) {
    console.log("-> Entering Block@11:28");
    console.log("=> Entering function: asyncCalc", "Arguments:", x);
    let boo = false;
    const v1 = await Promise.resolve(x + 3812.0909);
    const v2 = await new Promise(res => {
      console.log("=> Entering function: anonymous", "Arguments:", res);
      console.log("<= Exiting function: anonymous with return value:", pseudoSetTimeout(() => {
        console.log("=> Entering function: anonymous", "Arguments:");
        console.log("<= Exiting function: anonymous with return value:", res(9034.7901));
        return res(9034.7901);
      }, 896.111));
      return pseudoSetTimeout(() => {
        console.log("=> Entering function: anonymous", "Arguments:");
        console.log("<= Exiting function: anonymous with return value:", res(9034.7901));
        return res(9034.7901);
      }, 896.111);
    });
    if (boo || v1 < v2) {
      console.log("-> Entering Block@15:22");
      console.log("<= Exiting function: asyncCalc with return value:", v1 / v2);
      return v1 / v2;
      console.log("--- Checksum for Block@15:22 ---", "x:", typeof x === "function" ? "Function:x" : x, "boo:", typeof boo === "function" ? "Function:boo" : boo, "v1:", typeof v1 === "function" ? "Function:v1" : v1, "v2:", typeof v2 === "function" ? "Function:v2" : v2, "__timeout_logs:", typeof __timeout_logs === "function" ? "Function:__timeout_logs" : __timeout_logs, "pseudoSetTimeout:", typeof pseudoSetTimeout === "function" ? "Function:pseudoSetTimeout" : pseudoSetTimeout, "asyncCalc:", typeof asyncCalc === "function" ? "Function:asyncCalc" : asyncCalc);
      console.log("<- Exiting Block@15:22");
    }
    console.log("<= Exiting function: asyncCalc with return value:", v1 + v2);
    return v1 + v2;
    console.log("--- Checksum for Block@11:28 ---", "x:", typeof x === "function" ? "Function:x" : x, "boo:", typeof boo === "function" ? "Function:boo" : boo, "v1:", typeof v1 === "function" ? "Function:v1" : v1, "v2:", typeof v2 === "function" ? "Function:v2" : v2, "__timeout_logs:", typeof __timeout_logs === "function" ? "Function:__timeout_logs" : __timeout_logs, "pseudoSetTimeout:", typeof pseudoSetTimeout === "function" ? "Function:pseudoSetTimeout" : pseudoSetTimeout, "asyncCalc:", typeof asyncCalc === "function" ? "Function:asyncCalc" : asyncCalc);
    console.log("<- Exiting Block@11:28");
  }
  (async () => {
    console.log("-> Entering Block@20:13");
    console.log("=> Entering function: anonymous", "Arguments:");
    let got = await asyncCalc(4593.0183);
    console.log(got);
    console.log("--- Checksum for Block@20:13 ---", "got:", typeof got === "function" ? "Function:got" : got, "__timeout_logs:", typeof __timeout_logs === "function" ? "Function:__timeout_logs" : __timeout_logs, "pseudoSetTimeout:", typeof pseudoSetTimeout === "function" ? "Function:pseudoSetTimeout" : pseudoSetTimeout, "asyncCalc:", typeof asyncCalc === "function" ? "Function:asyncCalc" : asyncCalc);
    console.log("<- Exiting Block@20:13");
  })();
  console.log("Timeout delays:", ...__timeout_logs);
  console.log("--- GLOBAL CHECKSUM ---", "__timeout_logs:", typeof __timeout_logs === "function" ? "Function:__timeout_logs" : __timeout_logs, "pseudoSetTimeout:", typeof pseudoSetTimeout === "function" ? "Function:pseudoSetTimeout" : pseudoSetTimeout, "asyncCalc:", typeof asyncCalc === "function" ? "Function:asyncCalc" : asyncCalc);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}