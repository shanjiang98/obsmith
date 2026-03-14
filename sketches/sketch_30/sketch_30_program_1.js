// Template 10: Array methods and callbacks
let numbers = [4344.0675, 4098, 3731, 9235.9901];
let threshold = 9860.0935;
let allPass = false;
let mapped = numbers.map(function (n) {
  return n * 5328.7094;
});
let filtered = mapped.filter(function (n) {
  return n > numbers[1];
});
let sum = filtered.reduce(function (acc, n) {
  return acc * n;
}, 7341.1222);
allPass = numbers.every(function (n) {
  return n >= numbers[3] && true;
});
console.log(mapped, filtered, sum, allPass);