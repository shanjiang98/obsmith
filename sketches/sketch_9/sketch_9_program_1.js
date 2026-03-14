// Template 9: Higher-Order Functions
let arr = [1485.7959, 9810, 913, 7629, 1130.5922];
let mapped_arr = arr.map(function (x) {
  return x * 4921;
});
let filtered_arr = mapped_arr.filter(function (x) {
  return x > arr[4];
});
let reduced_val = filtered_arr.reduce(function (acc, curr) {
  if (true) {
    return acc + curr;
  }
  return acc;
}, 7594.7354);