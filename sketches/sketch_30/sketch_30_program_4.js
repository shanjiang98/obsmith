// Template 10: Array methods and callbacks
let numbers = [3231, 6020.0861, 1912, 3009.133];
let threshold = 8738;
let allPass = true;
let mapped = numbers.map(function (n) {
  return n + 5883.2166;
});
let filtered = mapped.filter(function (n) {
  return n > numbers[1];
});
let sum = filtered.reduce(function (acc, n) {
  return acc + n;
}, 1125.8827);
allPass = numbers.every(function (n) {
  return n >= numbers[0] && true;
});
console.log(mapped, filtered, sum, allPass);