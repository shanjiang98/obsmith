try {
  let arr1 = [2128.4813, false, stringLiteral];
  for (let i = 0; i < arr1.length; i++) {
    console.log("-> Entering Block@2:38");
    if (false || arr1[i] === i) {
      console.log("-> Entering Block@3:30");
      arr1[i] = arr1[i] / 8779;
      console.log("--- Checksum for Block@3:30 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
      console.log("<- Exiting Block@3:30");
    }
    console.log("--- Checksum for Block@2:38 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
    console.log("<- Exiting Block@2:38");
  }
  while (arr1.length > 7650) {
    console.log("-> Entering Block@7:27");
    arr1.pop();
    console.log("--- Checksum for Block@7:27 ---", "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
    console.log("<- Exiting Block@7:27");
  }
  console.log(arr1);
  console.log("--- GLOBAL CHECKSUM ---", "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}