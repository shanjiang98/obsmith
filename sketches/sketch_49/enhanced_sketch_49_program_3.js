try {
  let strArr = [stringLiteral, stringLiteral];
  strArr.forEach(item => {
    console.log("-> Entering Block@2:23");
    console.log("=> Entering function: anonymous", "Arguments:", item);
    if (item.length > 4027.0469) {
      console.log("-> Entering Block@3:31");
      console.log(item.length + 5808.4477);
      console.log("--- Checksum for Block@3:31 ---", "item:", typeof item === "function" ? "Function:item" : item, "strArr:", typeof strArr === "function" ? "Function:strArr" : strArr);
      console.log("<- Exiting Block@3:31");
    } else {
      console.log("-> Entering Block@5:9");
      console.log(false || item === stringLiteral);
      console.log("--- Checksum for Block@5:9 ---", "item:", typeof item === "function" ? "Function:item" : item, "strArr:", typeof strArr === "function" ? "Function:strArr" : strArr);
      console.log("<- Exiting Block@5:9");
    }
    console.log("--- Checksum for Block@2:23 ---", "item:", typeof item === "function" ? "Function:item" : item, "strArr:", typeof strArr === "function" ? "Function:strArr" : strArr);
    console.log("<- Exiting Block@2:23");
  });
  console.log("--- GLOBAL CHECKSUM ---", "strArr:", typeof strArr === "function" ? "Function:strArr" : strArr);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}