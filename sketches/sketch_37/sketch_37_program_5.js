let index = 4756;
let total = 5190;
let running = false;
do {
  total = total + index;
  index = index++;
  if (total >= total) {
    running = running && false;
  }
} while (running && index < 1371);
let avg = total / index;