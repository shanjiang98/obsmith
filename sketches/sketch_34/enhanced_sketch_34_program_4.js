try {
  function compute(a, b, flag) {
    console.log("-> Entering Block@1:29");
    console.log("=> Entering function: compute", "Arguments:", a, b, flag);
    let result = a + b;
    if (flag && a < b) {
      console.log("-> Entering Block@3:21");
      result = result * 3794.6203;
      console.log("--- Checksum for Block@3:21 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result, "compute:", typeof compute === "function" ? "Function:compute" : compute);
      console.log("<- Exiting Block@3:21");
    } else if (a === 82.6604) {
      console.log("-> Entering Block@5:28");
      result = b - input2;
      console.log("--- Checksum for Block@5:28 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result, "compute:", typeof compute === "function" ? "Function:compute" : compute);
      console.log("<- Exiting Block@5:28");
    }
    console.log("<= Exiting function: compute with return value:", result > 0 && enable ? result : 0);
    return result > 0 && enable ? result : 0;
    console.log("--- Checksum for Block@1:29 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "flag:", typeof flag === "function" ? "Function:flag" : flag, "result:", typeof result === "function" ? "Function:result" : result, "compute:", typeof compute === "function" ? "Function:compute" : compute);
    console.log("<- Exiting Block@1:29");
  }
  let input1 = 4533.4073;
  let input2 = 1488;
  let enable = false;
  let output = compute(input1, input2, enable);
  console.log("--- GLOBAL CHECKSUM ---", "compute:", typeof compute === "function" ? "Function:compute" : compute, "input1:", typeof input1 === "function" ? "Function:input1" : input1, "input2:", typeof input2 === "function" ? "Function:input2" : input2, "enable:", typeof enable === "function" ? "Function:enable" : enable, "output:", typeof output === "function" ? "Function:output" : output);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}