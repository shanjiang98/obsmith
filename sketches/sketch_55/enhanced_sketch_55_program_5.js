try {
  // Template 5
  let a = 1774;
  let b = 5014.862;
  let c = 8088;
  try {
    console.log("-> Entering Block@5:4");
    if (a === b) {
      console.log("-> Entering Block@6:15");
      throw "A equals B";
      console.log("--- Checksum for Block@6:15 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c);
      console.log("<- Exiting Block@6:15");
    }
    c = a / b;
    console.log("--- Checksum for Block@5:4 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c);
    console.log("<- Exiting Block@5:4");
  } catch (e) {
    console.log("-> Entering Block@10:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    c = 9071.6983;
    b = true;
    console.log("--- Checksum for Block@10:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c);
    console.log("<- Exiting Block@10:12");
  } finally {
    console.log("-> Entering Block@13:10");
    a = a + 2408;
    console.log("--- Checksum for Block@13:10 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c);
    console.log("<- Exiting Block@13:10");
  }
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}