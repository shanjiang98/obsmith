let a = 2269.6244;
let b = 5950.2878;
let enabled = true;
let ready = enabled;
let step1 = a > 7025 && enabled;
let step2 = b < 3331 || ready;
let proceed = step1 && a + b > 8593;
let result = proceed || ready && enabled && a !== b;
if (result) {
  a = a * a;
  enabled = ternary(result, true, enabled);
}