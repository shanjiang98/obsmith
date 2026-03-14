// Template 2: Array Manipulation and Loops
let arr = [156, 1945.2702, 5169.1764, 1679.7298, 6915.6532];
let bool_arr = [false, true, true];
for (let i = 0; i < arr.length; i++) {
  if (i % 2 === 0) {
    arr[i] = arr[i] * arr[3];
  } else {
    arr[i] = arr[i] + arr[4];
  }
}
for (let j = 0; j < bool_arr.length; j++) {
  if (bool_arr[0]) {
    bool_arr[j] = !bool_arr[0];
  }
}
let final_arr_elem = arr[arr[1] % 5];