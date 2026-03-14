try {
  let a = 9468.0976;
  let b = 572;
  let enabled = false;
  let ready = enabled;
  let step1 = a > 3780.9641 && enabled;
  let step2 = b < 5192.8004 || ready;
  let proceed = step1 && a + b > 539.5772;
  let result = proceed || ready && enabled && a !== b;
  if (result) {
    console.log("-> Entering Block@9:12");
    a = a * b;
    enabled = ternary(result, true, enabled);
    console.log("--- Checksum for Block@9:12 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "enabled:", typeof enabled === "function" ? "Function:enabled" : enabled, "ready:", typeof ready === "function" ? "Function:ready" : ready, "step1:", typeof step1 === "function" ? "Function:step1" : step1, "step2:", typeof step2 === "function" ? "Function:step2" : step2, "proceed:", typeof proceed === "function" ? "Function:proceed" : proceed, "result:", typeof result === "function" ? "Function:result" : result);
    console.log("<- Exiting Block@9:12");
  }
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "enabled:", typeof enabled === "function" ? "Function:enabled" : enabled, "ready:", typeof ready === "function" ? "Function:ready" : ready, "step1:", typeof step1 === "function" ? "Function:step1" : step1, "step2:", typeof step2 === "function" ? "Function:step2" : step2, "proceed:", typeof proceed === "function" ? "Function:proceed" : proceed, "result:", typeof result === "function" ? "Function:result" : result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}