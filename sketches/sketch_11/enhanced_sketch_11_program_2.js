try {
  // experimental/users/sjiangyy/js-ob-test/template_01.js
  // Arrays, for/for-of, nested ifs, postfix/prefix ops
  let n1 = 7409;
  let n2 = 8601.5651;
  let b1 = true;
  let arr = [n1++, --n2, 2216, false, 4132];
  for (let i = 0; i < arr.length; i++) {
    console.log("-> Entering Block@7:37");
    if (n2 <= arr[2] && arr[2] > n2) {
      console.log("-> Entering Block@8:35");
      arr[i] = n1 * n1;
      console.log("--- Checksum for Block@8:35 ---", "i:", typeof i === "function" ? "Function:i" : i, "n1:", typeof n1 === "function" ? "Function:n1" : n1, "n2:", typeof n2 === "function" ? "Function:n2" : n2, "b1:", typeof b1 === "function" ? "Function:b1" : b1, "arr:", typeof arr === "function" ? "Function:arr" : arr);
      console.log("<- Exiting Block@8:35");
    }
    for (const v of arr) {
      console.log("-> Entering Block@11:23");
      if (b1) {
        console.log("-> Entering Block@12:12");
        b1 = true;
        console.log("--- Checksum for Block@12:12 ---", "v:", typeof v === "function" ? "Function:v" : v, "i:", typeof i === "function" ? "Function:i" : i, "n1:", typeof n1 === "function" ? "Function:n1" : n1, "n2:", typeof n2 === "function" ? "Function:n2" : n2, "b1:", typeof b1 === "function" ? "Function:b1" : b1, "arr:", typeof arr === "function" ? "Function:arr" : arr);
        console.log("<- Exiting Block@12:12");
      }
      console.log("--- Checksum for Block@11:23 ---", "v:", typeof v === "function" ? "Function:v" : v, "i:", typeof i === "function" ? "Function:i" : i, "n1:", typeof n1 === "function" ? "Function:n1" : n1, "n2:", typeof n2 === "function" ? "Function:n2" : n2, "b1:", typeof b1 === "function" ? "Function:b1" : b1, "arr:", typeof arr === "function" ? "Function:arr" : arr);
      console.log("<- Exiting Block@11:23");
    }
    console.log("--- Checksum for Block@7:37 ---", "i:", typeof i === "function" ? "Function:i" : i, "n1:", typeof n1 === "function" ? "Function:n1" : n1, "n2:", typeof n2 === "function" ? "Function:n2" : n2, "b1:", typeof b1 === "function" ? "Function:b1" : b1, "arr:", typeof arr === "function" ? "Function:arr" : arr);
    console.log("<- Exiting Block@7:37");
  }
  console.log(arr, b1);
  console.log("--- GLOBAL CHECKSUM ---", "n1:", typeof n1 === "function" ? "Function:n1" : n1, "n2:", typeof n2 === "function" ? "Function:n2" : n2, "b1:", typeof b1 === "function" ? "Function:b1" : b1, "arr:", typeof arr === "function" ? "Function:arr" : arr);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}