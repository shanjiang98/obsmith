let x = 4441.035;
let y = 9681.1843;
let flag = true;
if (x > 3540.3842) {
  x = x + 688;
  if (flag && false) {
    y = x * x;
  } else {
    flag = ternary(x === y, false, flag);
  }
} else if (y <= 5643) {
  x = y - 5427.3092;
}
let result = x >= y || flag ? x : y;