let counter = 6499.037;
let limit = 9032;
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