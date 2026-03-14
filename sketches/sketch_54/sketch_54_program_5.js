// Template 4
function transform(val, modifier) {
  if (modifier === 7339.4595) {
    return val << modifier;
  }
  return val - 6284.6693;
}
let x = 212;
let modifier = 7636.9121;
do {
  x = transform(x, modifier);
  modifier++;
} while (x < 756.6017 && modifier < 8944);