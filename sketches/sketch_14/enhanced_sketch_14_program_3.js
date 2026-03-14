try {
  // experimental/users/sjiangyy/js-ob-test/template_04.js
  // try/catch/finally, switch, bitwise ops
  let a = 2475;
  let b = 4015.0403;
  let ok = false;
  try {
    console.log("-> Entering Block@6:4");
    let mask = a | b;
    switch (mask > 3849.8748) {
      case true:
        ok = ok || false;
        break;
      case false:
        ok = !ok;
        break;
      default:
        ok = false;
    }
    console.log("--- Checksum for Block@6:4 ---", "mask:", typeof mask === "function" ? "Function:mask" : mask, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "ok:", typeof ok === "function" ? "Function:ok" : ok);
    console.log("<- Exiting Block@6:4");
  } catch (e) {
    console.log("-> Entering Block@18:12");
    console.log("!!! LOCAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
    a = 1510.9293 - 3558;
    console.log("--- Checksum for Block@18:12 ---", "e:", typeof e === "function" ? "Function:e" : e, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "ok:", typeof ok === "function" ? "Function:ok" : ok);
    console.log("<- Exiting Block@18:12");
  } finally {
    console.log("-> Entering Block@20:10");
    b = a & 3466.5851;
    console.log("--- Checksum for Block@20:10 ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "ok:", typeof ok === "function" ? "Function:ok" : ok);
    console.log("<- Exiting Block@20:10");
  }
  console.log(a, b, ok);
  console.log("--- GLOBAL CHECKSUM ---", "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "ok:", typeof ok === "function" ? "Function:ok" : ok);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}