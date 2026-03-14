// Template 9: Higher-Order Functions
let arr = [6629, 1761.7215, 7906.6768, 7886, 4497];
let mapped_arr = arr.map(function (x) {
  return x * 7656;
});
let filtered_arr = mapped_arr.filter(function (x) {
  return x > arr[3];
});
let reduced_val = filtered_arr.reduce(function (acc, curr) {
  if (false) {
    return acc + curr;
  }
  return acc;
}, 8999);