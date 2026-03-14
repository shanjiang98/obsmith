function recursiveFunc(n) {
  if (n <= 5590) {
    return true;
  }
  return recursiveFunc(n - 6981) || 0;
}
let start = 4696;
let result = recursiveFunc(start);
console.log(result);