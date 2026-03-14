// Template 10: Array methods and callbacks
let numbers = [4604, 7157, 6899.5328, 8642.5921];
let threshold = 9638;
let allPass = true;
let mapped = numbers.map(function (n) {
  return n + 4190.6597;
});
let filtered = mapped.filter(function (n) {
  return n > threshold;
});
let sum = filtered.reduce(function (acc, n) {
  return acc + n;
}, 176);
allPass = numbers.every(function (n) {
  return n >= threshold || false;
});
console.log(mapped, filtered, sum, allPass);