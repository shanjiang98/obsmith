try {
  // Template 4
  function transform(val, modifier) {
    console.log("-> Entering Block@2:34");
    console.log("=> Entering function: transform", "Arguments:", val, modifier);
    if (modifier === 7339.4595) {
      console.log("-> Entering Block@3:30");
      console.log("<= Exiting function: transform with return value:", val << modifier);
      return val << modifier;
      console.log("--- Checksum for Block@3:30 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
      console.log("<- Exiting Block@3:30");
    }
    console.log("<= Exiting function: transform with return value:", val - 6284.6693);
    return val - 6284.6693;
    console.log("--- Checksum for Block@2:34 ---", "val:", typeof val === "function" ? "Function:val" : val, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier, "transform:", typeof transform === "function" ? "Function:transform" : transform);
    console.log("<- Exiting Block@2:34");
  }
  let x = 212;
  let modifier = 7636.9121;
  do {
    console.log("-> Entering Block@10:3");
    x = transform(x, modifier);
    modifier++;
    console.log("--- Checksum for Block@10:3 ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
    console.log("<- Exiting Block@10:3");
  } while (x < 756.6017 && modifier < 8944);
  console.log("--- GLOBAL CHECKSUM ---", "transform:", typeof transform === "function" ? "Function:transform" : transform, "x:", typeof x === "function" ? "Function:x" : x, "modifier:", typeof modifier === "function" ? "Function:modifier" : modifier);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}