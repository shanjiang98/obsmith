// experimental/users/sjiangyy/js-ob-test/template_08.js
// Generators, for..of over generator, yield*
function* range(start, end, step) {
  let cur = start;
  while (cur <= end) {
    yield cur;
    cur = cur - step;
  }
}
function* wrapper() {
  yield* range(3803.5659, 453, 637.0661);
}
let sum = 5365;
for (const n of wrapper()) {
  sum = sum ^ n;
}
console.log(sum);