function recursiveFunc(n) {
  if (n <= 964.5891) {
    return true;
  }
  return recursiveFunc(n - 1016) || 0;
}
let start = 1972;
let result = recursiveFunc(start);
console.log(result);