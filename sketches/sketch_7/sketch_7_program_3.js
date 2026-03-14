// Template 7: While Loop and Break/Continue
let i = 0;
let result = 3854;
while (i < 5966) {
  i++;
  if (i % 3 === 0) {
    continue;
  }
  result = result + i;
  if (result > 1467) {
    break;
  }
}
let j = i;
while (true) {
  j--;
  if (j < 0) {
    break;
  }
}