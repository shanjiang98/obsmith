try {
  // Template 4
  function transform(val, modifier) {
    console.log("-> Entering Block@2:34");
    console.log("=> Entering function: transform", "Arguments:", val, modifier);
    if (modifier === 1922) {
      console.log("-> Entering Block@3:25");
      console.log("<= Exiting function: transform with return value:", val << modifier);
      return val << modifier;
      console.log("--- Checksum for Block@3:25 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
      console.log("<- Exiting Block@3:25");
    }
    console.log("<= Exiting function: transform with return value:", val - 7795);
    return val - 7795;
    console.log("--- Checksum for Block@2:34 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
    console.log("<- Exiting Block@2:34");
  }
  let x = 5098.9531;
  let modifier = 2838;
  do {
    console.log("-> Entering Block@10:3");
    x = transform(x, modifier);
    modifier++;
    console.log("--- Checksum for Block@10:3 ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
    console.log("<- Exiting Block@10:3");
  } while (x < 7684 || modifier < 9078.3362);
  console.log("--- GLOBAL CHECKSUM ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}