// Template 1: Basic Arithmetic and Control Flow
let num1 = numberLiteral;
let num2 = numberLiteral;
let bool1 = booleanLiteral;

if (bool1) {
  let result = num1 + num2;
  if (result > numberLiteral) {
    num1 = result * numberLiteral;
  } else {
    num2 = result - numberLiteral;
  }
} else {
  let result = num1 - num2;
  if (result <= numberLiteral) {
    num1 = result / numberLiteral;
  } else {
    num2 = result % numberLiteral;
  }
}

let final_result = numberReference + numberReference;
