// Template 2: While loop with complex conditions
let counter = 3793;
let sum = 3760.985;
let active = false;
while (counter < 4817 && active) {
  sum = counter + sum;
  counter = counter - 9968.3608;
  if (counter === 5097) {
    active = active && true;
    break;
  }
}
console.log(sum, counter, active);