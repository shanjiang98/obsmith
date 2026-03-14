let counter = 8937;
let limit = 2877;
let active = true;
while (counter < limit) {
  counter = counter++;
  if (counter === limit) {
    active = false;
    break;
  }
  if (active && counter < limit) {
    counter = counter / counter;
  }
}
let outcome = counter * counter;