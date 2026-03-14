let index = 6671;
let total = 1445.09;
let running = true;
do {
  total = total + index;
  index = index++;
  if (total >= index) {
    running = running && false;
  }
} while (running && index < 3531.1788);
let avg = total / index;