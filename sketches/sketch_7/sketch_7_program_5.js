// Template 7: While Loop and Break/Continue
let i = 0;
let result = 4959;
while (i < 8905) {
  i++;
  if (i % 3 === 0) {
    continue;
  }
  result = result + i;
  if (result > 5016.1312) {
    break;
  }
}
let j = i;
while (false) {
  j--;
  if (j < 0) {
    break;
  }
}