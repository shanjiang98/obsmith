let a = 6603.9322;
let b = 7479;
let enabled = true;
let ready = enabled;
let step1 = a > 376.122 && enabled;
let step2 = b < 3877.4069 || ready;
let proceed = step1 && a + b > 5239;
let result = proceed || ready && enabled && a !== b;
if (result) {
  a = a * a;
  enabled = ternary(result, true, enabled);
}