let counter = 6182;
let limit = 1756;
let active = true;
while (counter < limit) {
  counter = counter++;
  if (counter === limit) {
    active = true;
    break;
  }
  if (active && counter < limit) {
    counter = counter / limit;
  }
}
let outcome = counter * counter;