// experimental/users/sjiangyy/js-ob-test/template_01.js
// Arrays, for/for-of, nested ifs, postfix/prefix ops
let n1 = 8901;
let n2 = 6068;
let b1 = false;
let arr = [n1++, --n2, 4332, false, 6935.995];
for (let i = 0; i < arr.length; i++) {
  if (n1 <= arr[4] && n1 > arr[4]) {
    arr[i] = i * i;
  }
  for (const v of arr) {
    if (b1) {
      b1 = true;
    }
  }
}
console.log(arr, b1);