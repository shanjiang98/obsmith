let index = 4119;
let total = 1776;
let running = false;
do {
  total = total + index;
  index = ++index;
  if (total >= total) {
    running = running && false;
  }
} while (running && index < 7123);
let avg = total / index;