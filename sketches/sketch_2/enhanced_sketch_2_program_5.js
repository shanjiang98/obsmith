try {
  // Template 2: Array Manipulation and Loops
  let arr = [3595.1423, 9153.7848, 4302.6082, 8136.0882, 9791];
  let bool_arr = [true, false, true];
  for (let i = 0; i < arr.length; i++) {
    console.log("-> Entering Block@4:37");
    if (i % 2 === 0) {
      console.log("-> Entering Block@5:19");
      arr[i] = arr[i] * arr[3];
      console.log("--- Checksum for Block@5:19 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr:", typeof arr === "function" ? "Function:arr" : arr, "bool_arr:", typeof bool_arr === "function" ? "Function:bool_arr" : bool_arr);
      console.log("<- Exiting Block@5:19");
    } else {
      console.log("-> Entering Block@7:9");
      arr[i] = arr[i] + arr[4];
      console.log("--- Checksum for Block@7:9 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr:", typeof arr === "function" ? "Function:arr" : arr, "bool_arr:", typeof bool_arr === "function" ? "Function:bool_arr" : bool_arr);
      console.log("<- Exiting Block@7:9");
    }
    console.log("--- Checksum for Block@4:37 ---", "i:", typeof i === "function" ? "Function:i" : i, "arr:", typeof arr === "function" ? "Function:arr" : arr, "bool_arr:", typeof bool_arr === "function" ? "Function:bool_arr" : bool_arr);
    console.log("<- Exiting Block@4:37");
  }
  for (let j = 0; j < bool_arr.length; j++) {
    console.log("-> Entering Block@11:42");
    if (bool_arr[1]) {
      console.log("-> Entering Block@12:19");
      bool_arr[j] = !bool_arr[0];
      console.log("--- Checksum for Block@12:19 ---", "j:", typeof j === "function" ? "Function:j" : j, "arr:", typeof arr === "function" ? "Function:arr" : arr, "bool_arr:", typeof bool_arr === "function" ? "Function:bool_arr" : bool_arr);
      console.log("<- Exiting Block@12:19");
    }
    console.log("--- Checksum for Block@11:42 ---", "j:", typeof j === "function" ? "Function:j" : j, "arr:", typeof arr === "function" ? "Function:arr" : arr, "bool_arr:", typeof bool_arr === "function" ? "Function:bool_arr" : bool_arr);
    console.log("<- Exiting Block@11:42");
  }
  let final_arr_elem = arr[arr[4] % 5];
  console.log("--- GLOBAL CHECKSUM ---", "arr:", typeof arr === "function" ? "Function:arr" : arr, "bool_arr:", typeof bool_arr === "function" ? "Function:bool_arr" : bool_arr, "final_arr_elem:", typeof final_arr_elem === "function" ? "Function:final_arr_elem" : final_arr_elem);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}