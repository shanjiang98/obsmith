// Template 9: Higher-Order Functions
let arr = [5813.0118, 1418, 7077.1352, 9829, 1915.789];
let mapped_arr = arr.map(function (x) {
  return x * 7983.4656;
});
let filtered_arr = mapped_arr.filter(function (x) {
  return x > arr[0];
});
let reduced_val = filtered_arr.reduce(function (acc, curr) {
  if (false) {
    return acc + curr;
  }
  return acc;
}, 839);