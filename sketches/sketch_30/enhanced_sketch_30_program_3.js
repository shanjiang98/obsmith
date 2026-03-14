try {
  // Template 10: Array methods and callbacks
  let numbers = [3325, 5057.0943, 2904, 4426.8548];
  let threshold = 6339;
  let allPass = true;
  let mapped = numbers.map(function (n) {
    console.log("-> Entering Block@5:38");
    console.log("=> Entering function: anonymous", "Arguments:", n);
    console.log("<= Exiting function: anonymous with return value:", n + 695.4457);
    return n + 695.4457;
    console.log("--- Checksum for Block@5:38 ---", "n:", typeof n === "function" ? "Function:n" : n, "numbers:", typeof numbers === "function" ? "Function:numbers" : numbers, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "allPass:", typeof allPass === "function" ? "Function:allPass" : allPass, "mapped:", typeof mapped === "function" ? "Function:mapped" : mapped);
    console.log("<- Exiting Block@5:38");
  });
  let filtered = mapped.filter(function (n) {
    console.log("-> Entering Block@8:42");
    console.log("=> Entering function: anonymous", "Arguments:", n);
    console.log("<= Exiting function: anonymous with return value:", n > numbers[1]);
    return n > numbers[1];
    console.log("--- Checksum for Block@8:42 ---", "n:", typeof n === "function" ? "Function:n" : n, "numbers:", typeof numbers === "function" ? "Function:numbers" : numbers, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "allPass:", typeof allPass === "function" ? "Function:allPass" : allPass, "mapped:", typeof mapped === "function" ? "Function:mapped" : mapped, "filtered:", typeof filtered === "function" ? "Function:filtered" : filtered);
    console.log("<- Exiting Block@8:42");
  });
  let sum = filtered.reduce(function (acc, n) {
    console.log("-> Entering Block@11:44");
    console.log("=> Entering function: anonymous", "Arguments:", acc, n);
    console.log("<= Exiting function: anonymous with return value:", acc + n);
    return acc + n;
    console.log("--- Checksum for Block@11:44 ---", "acc:", typeof acc === "function" ? "Function:acc" : acc, "n:", typeof n === "function" ? "Function:n" : n, "numbers:", typeof numbers === "function" ? "Function:numbers" : numbers, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "allPass:", typeof allPass === "function" ? "Function:allPass" : allPass, "mapped:", typeof mapped === "function" ? "Function:mapped" : mapped, "filtered:", typeof filtered === "function" ? "Function:filtered" : filtered, "sum:", typeof sum === "function" ? "Function:sum" : sum);
    console.log("<- Exiting Block@11:44");
  }, 8171.7356);
  allPass = numbers.every(function (n) {
    console.log("-> Entering Block@14:37");
    console.log("=> Entering function: anonymous", "Arguments:", n);
    console.log("<= Exiting function: anonymous with return value:", n >= numbers[1] || false);
    return n >= numbers[1] || false;
    console.log("--- Checksum for Block@14:37 ---", "n:", typeof n === "function" ? "Function:n" : n, "numbers:", typeof numbers === "function" ? "Function:numbers" : numbers, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "allPass:", typeof allPass === "function" ? "Function:allPass" : allPass, "mapped:", typeof mapped === "function" ? "Function:mapped" : mapped, "filtered:", typeof filtered === "function" ? "Function:filtered" : filtered, "sum:", typeof sum === "function" ? "Function:sum" : sum);
    console.log("<- Exiting Block@14:37");
  });
  console.log(mapped, filtered, sum, allPass);
  console.log("--- GLOBAL CHECKSUM ---", "numbers:", typeof numbers === "function" ? "Function:numbers" : numbers, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "allPass:", typeof allPass === "function" ? "Function:allPass" : allPass, "mapped:", typeof mapped === "function" ? "Function:mapped" : mapped, "filtered:", typeof filtered === "function" ? "Function:filtered" : filtered, "sum:", typeof sum === "function" ? "Function:sum" : sum);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}