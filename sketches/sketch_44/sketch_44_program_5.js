function recursiveFunc(n) {
  if (n <= 4580.926) {
    return false;
  }
  return recursiveFunc(n - 990) || 0;
}
let start = 7880.7323;
let result = recursiveFunc(start);
console.log(result);