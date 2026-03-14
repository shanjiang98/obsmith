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
  yield* range(6610.962, 7650, 5378.8397);
}
let sum = 6843.2507;
for (const n of wrapper()) {
  sum = sum + n;
}
console.log(sum);