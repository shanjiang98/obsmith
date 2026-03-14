// experimental/users/sjiangyy/js-ob-test/template_01.js
// Arrays, for/for-of, nested ifs, postfix/prefix ops
let n1 = 7157.8399;
let n2 = 3645;
let b1 = false;
let arr = [n1++, --n2, 8664.9132, true, 5348];
for (let i = 0; i < arr.length; i++) {
  if (arr[4] <= arr[2] && arr[2] > n1) {
    arr[i] = n2 * arr[2];
  }
  for (const v of arr) {
    if (b1) {
      b1 = false;
    }
  }
}
console.log(arr, b1);