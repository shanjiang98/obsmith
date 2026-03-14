try {
  // Template 3
  let data = [3960, true, true, "hello", 4];
  let a = 8201.9857;
  let b = false;
  let filteredData = data.filter(x => {
    console.log("=> Entering function: anonymous", "Arguments:", x);
    console.log("<= Exiting function: anonymous with return value:", x <= a);
    return x <= a;
  });
  let mappedData = filteredData.map(x => {
    console.log("-> Entering Block@6:39");
    console.log("=> Entering function: anonymous", "Arguments:", x);
    if (b) {
      console.log("-> Entering Block@7:9");
      console.log("<= Exiting function: anonymous with return value:", x * 4167);
      return x * 4167;
      console.log("--- Checksum for Block@7:9 ---", "x:", typeof x === "function" ? "Function:x" : x, "data:", typeof data === "function" ? "Function:data" : data, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "filteredData:", typeof filteredData === "function" ? "Function:filteredData" : filteredData, "mappedData:", typeof mappedData === "function" ? "Function:mappedData" : mappedData);
      console.log("<- Exiting Block@7:9");
    }
    console.log("<= Exiting function: anonymous with return value:", x / data[0]);
    return x / data[0];
    console.log("--- Checksum for Block@6:39 ---", "x:", typeof x === "function" ? "Function:x" : x, "data:", typeof data === "function" ? "Function:data" : data, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "filteredData:", typeof filteredData === "function" ? "Function:filteredData" : filteredData, "mappedData:", typeof mappedData === "function" ? "Function:mappedData" : mappedData);
    console.log("<- Exiting Block@6:39");
  });
  console.log("--- GLOBAL CHECKSUM ---", "data:", typeof data === "function" ? "Function:data" : data, "a:", typeof a === "function" ? "Function:a" : a, "b:", typeof b === "function" ? "Function:b" : b, "filteredData:", typeof filteredData === "function" ? "Function:filteredData" : filteredData, "mappedData:", typeof mappedData === "function" ? "Function:mappedData" : mappedData);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}