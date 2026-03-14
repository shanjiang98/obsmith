// Template 3: Function Calls and Scope
let global_num = 4529;
function operate(a, b) {
  let local_num = 4187.6685;
  if (true) {
    return (a + b) * local_num;
  }
  return (a - b) / local_num;
}
let result1 = operate(1547, 3656);
let result2 = operate(global_num, global_num);
if (result1 > result2) {
  global_num = result1;
} else {
  global_num = result2;
}