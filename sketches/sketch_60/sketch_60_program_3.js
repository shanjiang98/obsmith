// Template 10
function createCounter(initialValue, step) {
  let count = initialValue;
  return function () {
    count = count + step;
    return count;
  };
}
let counterA = createCounter(6529.0343, 9845);
let b = true;
if (b) {
  counterA();
  counterA();
}
let finalCount = counterA();