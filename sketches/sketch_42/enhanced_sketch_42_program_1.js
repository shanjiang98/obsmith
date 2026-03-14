try {
  let arr1 = [5198.6406, true, stringLiteral];
  for (let i = 0; i < arr1.length; i++) {
    console.log("-> Entering Block@2:38");
    if (true || arr1[i] === i) {
      console.log("-> Entering Block@3:29");
      arr1[i] = arr1[i] / 835.8402;
      console.log("--- Checksum for Block@3:29 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
      console.log("<- Exiting Block@3:29");
    }
    console.log("--- Checksum for Block@2:38 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr1:", typeof arr1 === "function" ? "Function:arr1" : arr1);
    console.log("<- Exiting Block@2:38");
  }
  while (arr1.length > 6749) {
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