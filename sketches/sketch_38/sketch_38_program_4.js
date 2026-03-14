let a = 9468.0976;
let b = 572;
let enabled = false;
let ready = enabled;
let step1 = a > 3780.9641 && enabled;
let step2 = b < 5192.8004 || ready;
let proceed = step1 && a + b > 539.5772;
let result = proceed || ready && enabled && a !== b;
if (result) {
  a = a * b;
  enabled = ternary(result, true, enabled);
}