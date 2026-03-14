// experimental/users/sjiangyy/js-ob-test/template_01.js
// Arrays, for/for-of, nested ifs, postfix/prefix ops
let n1 = 418.5418;
let n2 = 6767.5559;
let b1 = false;
let arr = [n1++, --n2, 996, false, 5879];
for (let i = 0; i < arr.length; i++) {
  if (arr[2] <= n1 || arr[4] > arr[4]) {
    arr[i] = arr[4] + arr[2];
  }
  for (const v of arr) {
    if (arr[3]) {
      b1 = true;
    }
  }
}
console.log(arr, b1);