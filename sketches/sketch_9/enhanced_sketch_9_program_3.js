try {
  // Template 9: Higher-Order Functions
  let arr = [5813.0118, 1418, 7077.1352, 9829, 1915.789];
  let mapped_arr = arr.map(function (x) {
    console.log("-> Entering Block@3:38");
    console.log("=> Entering function: anonymous", "Arguments:", x);
    console.log("<= Exiting function: anonymous with return value:", x * 7983.4656);
    return x * 7983.4656;
    console.log("--- Checksum for Block@3:38 ---", "x:", typeof x === "function" ? "Function:x" : x, "arr:", typeof arr === "function" ? "Function:arr" : arr, "mapped_arr:", typeof mapped_arr === "function" ? "Function:mapped_arr" : mapped_arr);
    console.log("<- Exiting Block@3:38");
  });
  let filtered_arr = mapped_arr.filter(function (x) {
    console.log("-> Entering Block@6:50");
    console.log("=> Entering function: anonymous", "Arguments:", x);
    console.log("<= Exiting function: anonymous with return value:", x > arr[0]);
    return x > arr[0];
    console.log("--- Checksum for Block@6:50 ---", "x:", typeof x === "function" ? "Function:x" : x, "arr:", typeof arr === "function" ? "Function:arr" : arr, "mapped_arr:", typeof mapped_arr === "function" ? "Function:mapped_arr" : mapped_arr, "filtered_arr:", typeof filtered_arr === "function" ? "Function:filtered_arr" : filtered_arr);
    console.log("<- Exiting Block@6:50");
  });
  let reduced_val = filtered_arr.reduce(function (acc, curr) {
    console.log("-> Entering Block@9:59");
    console.log("=> Entering function: anonymous", "Arguments:", acc, curr);
    if (false) {
      console.log("-> Entering Block@10:13");
      console.log("<= Exiting function: anonymous with return value:", acc + curr);
      return acc + curr;
      console.log("--- Checksum for Block@10:13 ---", "acc:", typeof acc === "function" ? "Function:acc" : acc, "curr:", typeof curr === "function" ? "Function:curr" : curr, "arr:", typeof arr === "function" ? "Function:arr" : arr, "mapped_arr:", typeof mapped_arr === "function" ? "Function:mapped_arr" : mapped_arr, "filtered_arr:", typeof filtered_arr === "function" ? "Function:filtered_arr" : filtered_arr, "reduced_val:", typeof reduced_val === "function" ? "Function:reduced_val" : reduced_val);
      console.log("<- Exiting Block@10:13");
    }
    console.log("<= Exiting function: anonymous with return value:", acc);
    return acc;
    console.log("--- Checksum for Block@9:59 ---", "acc:", typeof acc === "function" ? "Function:acc" : acc, "curr:", typeof curr === "function" ? "Function:curr" : curr, "arr:", typeof arr === "function" ? "Function:arr" : arr, "mapped_arr:", typeof mapped_arr === "function" ? "Function:mapped_arr" : mapped_arr, "filtered_arr:", typeof filtered_arr === "function" ? "Function:filtered_arr" : filtered_arr, "reduced_val:", typeof reduced_val === "function" ? "Function:reduced_val" : reduced_val);
    console.log("<- Exiting Block@9:59");
  }, 839);
  console.log("--- GLOBAL CHECKSUM ---", "arr:", typeof arr === "function" ? "Function:arr" : arr, "mapped_arr:", typeof mapped_arr === "function" ? "Function:mapped_arr" : mapped_arr, "filtered_arr:", typeof filtered_arr === "function" ? "Function:filtered_arr" : filtered_arr, "reduced_val:", typeof reduced_val === "function" ? "Function:reduced_val" : reduced_val);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}