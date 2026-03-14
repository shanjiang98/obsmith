// experimental/users/sjiangyy/js-ob-test/template_01.js
// Arrays, for/for-of, nested ifs, postfix/prefix ops
let n1 = 6529;
let n2 = 6525;
let b1 = false;
let arr = [n1++, --n2, 5802.602, true, 1949.6563];
for (let i = 0; i < arr.length; i++) {
  if (n1 <= n1 || arr[4] > n1) {
    arr[i] = i + n2;
  }
  for (const v of arr) {
    if (b1) {
      b1 = false;
    }
  }
}
console.log(arr, b1);