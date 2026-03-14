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
  yield* range(3550.1338, 6449, 3630.7721);
}
let sum = 3632;
for (const n of wrapper()) {
  sum = sum ^ n;
}
console.log(sum);