// Template 3: Function Calls and Scope
let global_num = 9534.8148;
function operate(a, b) {
  let local_num = 3826.1394;
  if (true) {
    return (a + b) * local_num;
  }
  return (a - b) / local_num;
}
let result1 = operate(161.9995, 8780.5511);
let result2 = operate(global_num, global_num);
if (result1 > result2) {
  global_num = result1;
} else {
  global_num = result2;
}