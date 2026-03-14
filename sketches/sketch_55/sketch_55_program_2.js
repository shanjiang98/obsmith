// Template 5
let a = 1805;
let b = 2560.6902;
let c = 1215.3168;
try {
  if (a === b) {
    throw "A equals B";
  }
  c = a / b;
} catch (e) {
  c = 81;
  b = true;
} finally {
  a = a + 3674;
}