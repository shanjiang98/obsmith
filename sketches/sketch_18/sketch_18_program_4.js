// experimental/users/sjiangyy/js-ob-test/template_08.js
// Generators, for..of over generator, yield*
function* range(start, end, step) {
  let cur = start;
  while (cur <= end) {
    yield cur;
    cur = cur + step;
  }
}
function* wrapper() {
  yield* range(2357.0178, 7620.7715, 3434.6569);
}
let sum = 6923.0419;
for (const n of wrapper()) {
  sum = sum ^ n;
}
console.log(sum);