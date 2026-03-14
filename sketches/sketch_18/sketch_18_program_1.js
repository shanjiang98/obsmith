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
  yield* range(598.2908, 4364, 2539);
}
let sum = 8534.0072;
for (const n of wrapper()) {
  sum = sum ^ n;
}
console.log(sum);