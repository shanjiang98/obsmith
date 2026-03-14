let counter = 8579;
let limit = 440.8993;
let active = true;
while (counter < limit) {
  counter = counter + 4331;
  if (counter === limit) {
    active = true;
    break;
  }
  if (active && counter < limit) {
    counter = counter / limit;
  }
}
let outcome = counter * limit;