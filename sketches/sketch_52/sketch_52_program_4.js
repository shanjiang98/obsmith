// Template 2
let obj = {
  a: 983,
  b: 8586,
  c: false
};
let counter = 3069;
while (counter > 4816) {
  obj.a = obj.a - obj.b;
  if (obj.c) {
    obj.b = obj.a + counter;
    obj.c = !obj.c;
  } else {
    obj.c = false;
  }
  counter--;
}