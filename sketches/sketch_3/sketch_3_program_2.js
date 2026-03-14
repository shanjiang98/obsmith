// Template 3: Function Calls and Scope
let global_num = 9886;
function operate(a, b) {
  let local_num = 730;
  if (false) {
    return (a + b) * local_num;
  }
  return (a - b) / local_num;
}
let result1 = operate(710, 5144);
let result2 = operate(local_num, global_num);
if (result1 > result2) {
  global_num = result1;
} else {
  global_num = result2;
}