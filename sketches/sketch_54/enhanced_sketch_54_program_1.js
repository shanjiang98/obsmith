try {
  // Template 4
  function transform(val, modifier) {
    console.log("-> Entering Block@2:34");
    console.log("=> Entering function: transform", "Arguments:", val, modifier);
    if (modifier === 751) {
      console.log("-> Entering Block@3:24");
      console.log("<= Exiting function: transform with return value:", val << modifier);
      return val << modifier;
      console.log("--- Checksum for Block@3:24 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
      console.log("<- Exiting Block@3:24");
    }
    console.log("<= Exiting function: transform with return value:", val - 6403);
    return val - 6403;
    console.log("--- Checksum for Block@2:34 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
    console.log("<- Exiting Block@2:34");
  }
  let x = 779;
  let modifier = 1581.9294;
  do {
    console.log("-> Entering Block@10:3");
    x = transform(x, modifier);
    modifier++;
    console.log("--- Checksum for Block@10:3 ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
    console.log("<- Exiting Block@10:3");
  } while (x < 362.2639 || modifier < 469.2902);
  console.log("--- GLOBAL CHECKSUM ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}