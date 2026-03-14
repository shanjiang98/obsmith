// Template 3: Function Calls and Scope
let global_num = numberLiteral;

function operate(a, b) {
  let local_num = numberLiteral;
  if (booleanReference) {
    return (a + b) * local_num;
  }
  return (a - b) / local_num;
}

let result1 = operate(numberLiteral, numberLiteral);
let result2 = operate(numberReference, global_num);

if (result1 > result2) {
  global_num = result1;
} else {
  global_num = result2;
}
