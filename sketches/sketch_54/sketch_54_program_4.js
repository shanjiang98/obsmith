// Template 4
function transform(val, modifier) {
  if (modifier === 2389) {
    return val << modifier;
  }
  return val - 603.4433;
}
let x = 4301.7587;
let modifier = 1029.4916;
do {
  x = transform(x, modifier);
  modifier++;
} while (x < 77.5639 || modifier < 3674.0445);