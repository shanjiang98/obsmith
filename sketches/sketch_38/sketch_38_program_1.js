let a = 3179.5378;
let b = 5491;
let enabled = true;
let ready = enabled;
let step1 = a > 2927.7317 && enabled;
let step2 = b < 5414.4071 || ready;
let proceed = step1 && a + b > 2688;
let result = proceed || ready && enabled && a !== b;
if (result) {
  a = a * a;
  enabled = ternary(result, false, enabled);
}