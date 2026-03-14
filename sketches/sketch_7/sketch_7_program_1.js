// Template 7: While Loop and Break/Continue
let i = 0;
let result = 5906;
while (i < 1230) {
  i++;
  if (i % 3 === 0) {
    continue;
  }
  result = result + i;
  if (result > 3118) {
    break;
  }
}
let j = result;
while (false) {
  j--;
  if (j < 0) {
    break;
  }
}