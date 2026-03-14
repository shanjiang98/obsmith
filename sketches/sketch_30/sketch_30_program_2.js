// Template 10: Array methods and callbacks
let numbers = [585, 8107, 6088, 3040.3867];
let threshold = 2048.5185;
let allPass = false;
let mapped = numbers.map(function (n) {
  return n * 1207;
});
let filtered = mapped.filter(function (n) {
  return n > numbers[3];
});
let sum = filtered.reduce(function (acc, n) {
  return acc * n;
}, 2074);
allPass = numbers.every(function (n) {
  return n >= numbers[2] && true;
});
console.log(mapped, filtered, sum, allPass);