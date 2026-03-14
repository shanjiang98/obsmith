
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
  let boo = false;
  const v1 = await Promise.resolve(x + 8865);
  const v2 = await new Promise(res => pseudoSetTimeout(() => res(2129), 4842.6816));
  if (boo || v1 < v2) {
    return v1 / v2;
  }
  return v1 + v2;
}
(async () => {
  let got = await asyncCalc(1333);
  console.log(got);
})();
console.log("Timeout delays:", ...__timeout_logs);