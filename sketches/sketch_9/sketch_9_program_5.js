// Template 9: Higher-Order Functions
let arr = [7432, 8589, 2202.0404, 7772.2614, 3721];
let mapped_arr = arr.map(function (x) {
  return x * 3139.6277;
});
let filtered_arr = mapped_arr.filter(function (x) {
  return x > arr[0];
});
let reduced_val = filtered_arr.reduce(function (acc, curr) {
  if (false) {
    return acc + curr;
  }
  return acc;
}, 5400);