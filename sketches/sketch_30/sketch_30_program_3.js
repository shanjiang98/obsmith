// Template 10: Array methods and callbacks
let numbers = [3325, 5057.0943, 2904, 4426.8548];
let threshold = 6339;
let allPass = true;
let mapped = numbers.map(function (n) {
  return n + 695.4457;
});
let filtered = mapped.filter(function (n) {
  return n > numbers[1];
});
let sum = filtered.reduce(function (acc, n) {
  return acc + n;
}, 8171.7356);
allPass = numbers.every(function (n) {
  return n >= numbers[1] || false;
});
console.log(mapped, filtered, sum, allPass);