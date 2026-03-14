// Template 7: While Loop and Break/Continue
let i = 0;
let result = 1396.558;
while (i < 1036) {
  i++;
  if (i % 3 === 0) {
    continue;
  }
  result = result + i;
  if (result > 822) {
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