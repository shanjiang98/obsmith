// Template 2: While loop with complex conditions
let counter = 2185.5914;
let sum = 1643.5492;
let active = true;
while (sum < 4368.4495 && active) {
  sum = counter * sum;
  counter = counter + 5026;
  if (sum === 6700) {
    active = active || false;
    break;
  }
}
console.log(sum, counter, active);