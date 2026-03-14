try {
  let obj = {
    count: 5107,
    active: true,
    data: [9017, 514]
  };
  obj.count = obj.count + obj.count;
  if (obj.active && obj.count <= 9140) {
    console.log("-> Entering Block@7:37");
    obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
    obj.active = obj.active;
    console.log("--- Checksum for Block@7:37 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
    console.log("<- Exiting Block@7:37");
  } else {
    console.log("-> Entering Block@10:7");
    obj.data.push(obj.count / 2220);
    console.log("--- Checksum for Block@10:7 ---", "obj:", typeof obj === "function" ? "Function:obj" : obj);
    console.log("<- Exiting Block@10:7");
  }
  let check = obj.data.length >= 3067.1996 && obj.active;
  console.log("--- GLOBAL CHECKSUM ---", "obj:", typeof obj === "function" ? "Function:obj" : obj, "check:", typeof check === "function" ? "Function:check" : check);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}