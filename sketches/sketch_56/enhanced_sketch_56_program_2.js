try {
  // Template 6
  let matrix = [[7473.8435, 882], [246, 3359]];
  let b1 = false;
  for (let i = 0; i < matrix.length; i++) {
    console.log("-> Entering Block@4:40");
    for (let j = 0; j < matrix[i].length; j++) {
      console.log("-> Entering Block@5:45");
      if (b1 && i != j) {
        console.log("-> Entering Block@6:22");
        matrix[i][j] = matrix[i][j] * 9869;
        console.log("--- Checksum for Block@6:22 ---", "j:", typeof j === "function" ? "Function:j" : j, "i:", typeof i === "function" ? "Function:i" : i, "matrix:", typeof matrix === "function" ? "Function:matrix" : matrix, "b1:", typeof b1 === "function" ? "Function:b1" : b1);
        console.log("<- Exiting Block@6:22");
      } else {
        console.log("-> Entering Block@8:11");
        matrix[i][j]++;
        console.log("--- Checksum for Block@8:11 ---", "j:", typeof j === "function" ? "Function:j" : j, "i:", typeof i === "function" ? "Function:i" : i, "matrix:", typeof matrix === "function" ? "Function:matrix" : matrix, "b1:", typeof b1 === "function" ? "Function:b1" : b1);
        console.log("<- Exiting Block@8:11");
      }
      console.log("--- Checksum for Block@5:45 ---", "j:", typeof j === "function" ? "Function:j" : j, "i:", typeof i === "function" ? "Function:i" : i, "matrix:", typeof matrix === "function" ? "Function:matrix" : matrix, "b1:", typeof b1 === "function" ? "Function:b1" : b1);
      console.log("<- Exiting Block@5:45");
    }
    console.log("--- Checksum for Block@4:40 ---", "i:", typeof i === "function" ? "Function:i" : i, "matrix:", typeof matrix === "function" ? "Function:matrix" : matrix, "b1:", typeof b1 === "function" ? "Function:b1" : b1);
    console.log("<- Exiting Block@4:40");
  }
  console.log("--- GLOBAL CHECKSUM ---", "matrix:", typeof matrix === "function" ? "Function:matrix" : matrix, "b1:", typeof b1 === "function" ? "Function:b1" : b1);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}