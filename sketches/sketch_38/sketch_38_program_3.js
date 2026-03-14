let a = 8528.3951;
let b = 6069;
let enabled = true;
let ready = enabled;
let step1 = a > 6106.2836 && enabled;
let step2 = b < 9253.5075 || ready;
let proceed = step1 && a + b > 2164;
let result = proceed || ready && enabled && a !== b;
if (result) {
  a = a * a;
  enabled = ternary(result, false, enabled);
}