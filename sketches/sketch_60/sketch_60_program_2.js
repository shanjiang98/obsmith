// Template 10
function createCounter(initialValue, step) {
  let count = initialValue;
  return function () {
    count = count + step;
    return count;
  };
}
let counterA = createCounter(7787, 6082);
let b = false;
if (b) {
  counterA();
  counterA();
}
let finalCount = counterA();