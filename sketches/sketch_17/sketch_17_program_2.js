
// --- Injected for determinism ---
const __timeout_logs = [];
function pseudoSetTimeout(callback, delay) {
  __timeout_logs.push(delay);
  callback();
}
// --- End of injection ---
// experimental/users/sjiangyy/js-ob-test/template_07.js
// Async/Await, Promises, microtasks
async function asyncCalc(x) {
  let boo = true;
  const v1 = await Promise.resolve(x + 9160.3355);
  const v2 = await new Promise(res => pseudoSetTimeout(() => res(4079), 9904));
  if (boo && v1 < v2) {
    return v1 / v2;
  }
  return v1 * v2;
}
(async () => {
  let got = await asyncCalc(9588);
  console.log(got);
})();
console.log("Timeout delays:", ...__timeout_logs);