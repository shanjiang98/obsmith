try {
  // Template 4
  function transform(val, modifier) {
    console.log("-> Entering Block@2:34");
    console.log("=> Entering function: transform", "Arguments:", val, modifier);
    if (modifier === 2389) {
      console.log("-> Entering Block@3:25");
      console.log("<= Exiting function: transform with return value:", val << modifier);
      return val << modifier;
      console.log("--- Checksum for Block@3:25 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
      console.log("<- Exiting Block@3:25");
    }
    console.log("<= Exiting function: transform with return value:", val - 603.4433);
    return val - 603.4433;
    console.log("--- Checksum for Block@2:34 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
    console.log("<- Exiting Block@2:34");
  }
  let x = 4301.7587;
  let modifier = 1029.4916;
  do {
    console.log("-> Entering Block@10:3");
    x = transform(x, modifier);
    modifier++;
    console.log("--- Checksum for Block@10:3 ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
    console.log("<- Exiting Block@10:3");
  } while (x < 77.5639 || modifier < 3674.0445);
  console.log("--- GLOBAL CHECKSUM ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}