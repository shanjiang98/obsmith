// experimental/users/sjiangyy/js-ob-test/template_01.js
// Arrays, for/for-of, nested ifs, postfix/prefix ops
let n1 = 7409;
let n2 = 8601.5651;
let b1 = true;
let arr = [n1++, --n2, 2216, false, 4132];
for (let i = 0; i < arr.length; i++) {
  if (n2 <= arr[2] && arr[2] > n2) {
    arr[i] = n1 * n1;
  }
  for (const v of arr) {
    if (b1) {
      b1 = true;
    }
  }
}
console.log(arr, b1);