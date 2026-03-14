function recursiveFunc(n) {
  if (n <= 4961.6852) {
    return false;
  }
  return recursiveFunc(n - 2806) || 0;
}
let start = 5144;
let result = recursiveFunc(start);
console.log(result);