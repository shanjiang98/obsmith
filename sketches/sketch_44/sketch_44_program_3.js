function recursiveFunc(n) {
  if (n <= 857.7772) {
    return false;
  }
  return recursiveFunc(n - 5566.3617) || 0;
}
let start = 9886;
let result = recursiveFunc(start);
console.log(result);