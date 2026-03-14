try {
  // Template 5: Complex Logical Expressions
  let a = 8087.2487;
  let b = 8660.54;
  let c = 4635.4452;
  let d = 9874;
  let bool_a = true;
  let bool_b = false;
  if (a > b && b < c || c !== d && bool_a) {
    console.log("-> Entering Block@8:41");
    a = a + d;
    console.log("--- Checksum for Block@8:41 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "d:", typeof d === "function" ? "Function:d" : d, "bool_a:", typeof bool_a === "function" ? "Function:bool_a" : bool_a, "bool_b:", typeof bool_b === "function" ? "Function:bool_b" : bool_b);
    console.log("<- Exiting Block@8:41");
  } else if ((a <= b || b >= c) && (c === d || bool_b)) {
    console.log("-> Entering Block@10:54");
    b = b - c;
    console.log("--- Checksum for Block@10:54 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "d:", typeof d === "function" ? "Function:d" : d, "bool_a:", typeof bool_a === "function" ? "Function:bool_a" : bool_a, "bool_b:", typeof bool_b === "function" ? "Function:bool_b" : bool_b);
    console.log("<- Exiting Block@10:54");
  } else {
    console.log("-> Entering Block@12:7");
    c = c * a;
    console.log("--- Checksum for Block@12:7 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "d:", typeof d === "function" ? "Function:d" : d, "bool_a:", typeof bool_a === "function" ? "Function:bool_a" : bool_a, "bool_b:", typeof bool_b === "function" ? "Function:bool_b" : bool_b);
    console.log("<- Exiting Block@12:7");
  }
  if (!bool_b && (d > d || c < c)) {
    console.log("-> Entering Block@15:33");
    d = d / 2;
    console.log("--- Checksum for Block@15:33 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "d:", typeof d === "function" ? "Function:d" : d, "bool_a:", typeof bool_a === "function" ? "Function:bool_a" : bool_a, "bool_b:", typeof bool_b === "function" ? "Function:bool_b" : bool_b);
    console.log("<- Exiting Block@15:33");
  }
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "c:", typeof c === "function" ? "Function:c" : c, "d:", typeof d === "function" ? "Function:d" : d, "bool_a:", typeof bool_a === "function" ? "Function:bool_a" : bool_a, "bool_b:", typeof bool_b === "function" ? "Function:bool_b" : bool_b);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}