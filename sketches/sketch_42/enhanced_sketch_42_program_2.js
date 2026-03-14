try {
  let arr1 = [1300.3164, false, stringLiteral];
  for (let i = 0; i < arr1.length; i++) {
    console.log("-> Entering Block@2:38");
    if (true || arr1[i] === arr1[0]) {
      console.log("-> Entering Block@3:35");
      arr1[i] = arr1[i] / 7566.9878;
      console.log("--- Checksum for Block@3:35 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
      console.log("<- Exiting Block@3:35");
    }
    console.log("--- Checksum for Block@2:38 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
    console.log("<- Exiting Block@2:38");
  }
  while (arr1.length > 8236.2991) {
    console.log("-> Entering Block@7:32");
    arr1.pop();
    console.log("--- Checksum for Block@7:32 ---", "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
    console.log("<- Exiting Block@7:32");
  }
  console.log(arr1);
  console.log("--- GLOBAL CHECKSUM ---", "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}