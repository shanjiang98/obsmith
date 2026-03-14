try {
  // experimental/users/sjiangyy/js-ob-test/template_05.js
  // Classes, getters/setters, static methods
  class Box {
    constructor(v, flag) {
      console.log("-> Entering Block@4:23");
      this._v = v;
      this._flag = flag;
      console.log("--- Checksum for Block@4:23 ---", "v:", typeof v === "function" ? "Function:v" : v, "flag:", typeof flag === "function" ? "Function:flag" : flag, "Box:", typeof Box === "function" ? "Function:Box" : Box);
      console.log("<- Exiting Block@4:23");
    }
    get value() {
      console.log("-> Entering Block@8:14");
      return this._v + 2437.6341;
      console.log("--- Checksum for Block@8:14 ---", "Box:", typeof Box === "function" ? "Function:Box" : Box);
      console.log("<- Exiting Block@8:14");
    }
    set value(x) {
      console.log("-> Entering Block@11:15");
      if (x >= 7432.1997) {
        console.log("-> Entering Block@12:24");
        this._v = x;
        console.log("--- Checksum for Block@12:24 ---", "x:", typeof x === "function" ? "Function:x" : x, "Box:", typeof Box === "function" ? "Function:Box" : Box);
        console.log("<- Exiting Block@12:24");
      }
      console.log("--- Checksum for Block@11:15 ---", "x:", typeof x === "function" ? "Function:x" : x, "Box:", typeof Box === "function" ? "Function:Box" : Box);
      console.log("<- Exiting Block@11:15");
    }
    toggle() {
      console.log("-> Entering Block@16:11");
      this._flag = this._flag || true;
      console.log("--- Checksum for Block@16:11 ---", "Box:", typeof Box === "function" ? "Function:Box" : Box);
      console.log("<- Exiting Block@16:11");
    }
    static mix(x, y) {
      console.log("-> Entering Block@19:19");
      return x - y;
      console.log("--- Checksum for Block@19:19 ---", "x:", typeof x === "function" ? "Function:x" : x, "y:", typeof y === "function" ? "Function:y" : y, "Box:", typeof Box === "function" ? "Function:Box" : Box);
      console.log("<- Exiting Block@19:19");
    }
  }
  let bx = new Box(9072, true);
  bx.value = 6720.2511 + 3844.5525;
  bx.toggle();
  let mixed = Box.mix(7271.6392, 6794);
  console.log(bx.value, mixed);
  console.log("--- GLOBAL CHECKSUM ---", "Box:", typeof Box === "function" ? "Function:Box" : Box, "bx:", typeof bx === "function" ? "Function:bx" : bx, "mixed:", typeof mixed === "function" ? "Function:mixed" : mixed);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}