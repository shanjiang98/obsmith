// Template 4
function transform(val, modifier) {
  if (modifier === 5680) {
    return val << modifier;
  }
  return val - 4208.7472;
}
let x = 1521.8373;
let modifier = 1684;
do {
  x = transform(x, modifier);
  modifier++;
} while (x < 7994 || modifier < 8293.4327);