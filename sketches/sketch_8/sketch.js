// Template 8: Bitwise Operations
let num1 = numberLiteral;
let num2 = numberLiteral;

let and_result = num1 & num2;
let or_result = num1 | num2;
let xor_result = num1 ^ num2;
let not_result = ~num1;
let left_shift = num1 << numberLiteral;
let right_shift = num2 >> numberLiteral;

let final_result = (and_result + or_result) ^ (xor_result - (left_shift % right_shift));
final_result = final_result & numberReference;
