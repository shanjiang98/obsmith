try {
  let obj = {
    count: 9401,
    active: false,
    data: [5394, 8837.0762]
  };
  obj.count = obj.count + obj.count;
  if (obj.active && obj.count <= 8748) {
    console.log("-> Entering Block@7:37");
    obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
    obj.active = obj.active;
    console.log("--- Checksum for Block@7:37 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
    console.log("<- Exiting Block@7:37");
  } else {
    console.log("-> Entering Block@10:7");
    obj.data.push(obj.count / 7725.8728);
    console.log("--- Checksum for Block@10:7 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
    console.log("<- Exiting Block@10:7");
  }
  let check = obj.data.length >= 1 && obj.active;
  console.log("--- GLOBAL CHECKSUM ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "check:", typeof check === "function" ? "Function:check" : check);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}