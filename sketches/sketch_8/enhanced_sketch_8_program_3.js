try {
  // Template 8: Bitwise Operations
  let num1 = 8611.1216;
  let num2 = 3407.4381;
  let and_result = num1 & num2;
  let or_result = num1 | num2;
  let xor_result = num1 ^ num2;
  let not_result = ~num1;
  let left_shift = num1 << 1196.259;
  let right_shift = num2 >> 1704.8989;
  let final_result = and_result + or_result ^ xor_result - left_shift % right_shift;
  final_result = final_result & num1;
  console.log("--- GLOBAL CHECKSUM ---", "num1:", typeof num1 === "function" ? "Function:num1" : num1, "num2:", typeof num2 === "function" ? "Function:num2" : num2, "and_result:", typeof and_result === "function" ? "Function:and_result" : and_result, "or_result:", typeof or_result === "function" ? "Function:or_result" : or_result, "xor_result:", typeof xor_result === "function" ? "Function:xor_result" : xor_result, "not_result:", typeof not_result === "function" ? "Function:not_result" : not_result, "left_shift:", typeof left_shift === "function" ? "Function:left_shift" : left_shift, "right_shift:", typeof right_shift === "function" ? "Function:right_shift" : right_shift, "final_result:", typeof final_result === "function" ? "Function:final_result" : final_result);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}