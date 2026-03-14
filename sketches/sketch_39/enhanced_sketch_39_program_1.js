try {
  let nums = [4263.0698, 8629.7453, 8988.3408, 4773.7425];
  let threshold = 9845.3487;
  let includeZeros = false;
  let doubled = nums.map(n => {
    console.log("=> Entering function: anonymous", "Arguments:", n);
    console.log("<= Exiting function: anonymous with return value:", n * 2);
    return n * 2;
  });
  let filtered = doubled.filter(n => {
    console.log("-> Entering Block@5:35");
    console.log("=> Entering function: anonymous", "Arguments:", n);
    console.log("<= Exiting function: anonymous with return value:", n >= threshold && (includeZeros || n !== 0));
    return n >= threshold && (includeZeros || n !== 0);
    console.log("--- Checksum for Block@5:35 ---", "n:", typeof n === "function" ? "Function:n" : n, "nums:", typeof nums === "function" ? "Function:nums" : nums, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "includeZeros:", typeof includeZeros === "function" ? "Function:includeZeros" : includeZeros, "doubled:", typeof doubled === "function" ? "Function:doubled" : doubled, "filtered:", typeof filtered === "function" ? "Function:filtered" : filtered);
    console.log("<- Exiting Block@5:35");
  });
  let finalLength = filtered.length;
  let isEmpty = finalLength === 0;
  console.log("--- GLOBAL CHECKSUM ---", "nums:", typeof nums === "function" ? "Function:nums" : nums, "threshold:", typeof threshold === "function" ? "Function:threshold" : threshold, "includeZeros:", typeof includeZeros === "function" ? "Function:includeZeros" : includeZeros, "doubled:", typeof doubled === "function" ? "Function:doubled" : doubled, "filtered:", typeof filtered === "function" ? "Function:filtered" : filtered, "finalLength:", typeof finalLength === "function" ? "Function:finalLength" : finalLength, "isEmpty:", typeof isEmpty === "function" ? "Function:isEmpty" : isEmpty);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}