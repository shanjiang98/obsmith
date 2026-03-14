// Template 9: Higher-Order Functions
let arr = [3696, 4561.1679, 5074.66, 3995, 2871];
let mapped_arr = arr.map(function (x) {
  return x * 7562.285;
});
let filtered_arr = mapped_arr.filter(function (x) {
  return x > arr[4];
});
let reduced_val = filtered_arr.reduce(function (acc, curr) {
  if (false) {
    return acc + curr;
  }
  return acc;
}, 9413);