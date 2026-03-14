// Template 2: Array Manipulation and Loops
let arr = [8270.5924, 4548, 399, 5668.7181, 8230.4188];
let bool_arr = [false, false, true];
for (let i = 0; i < arr.length; i++) {
  if (i % 2 === 0) {
    arr[i] = arr[i] * arr[0];
  } else {
    arr[i] = arr[i] + arr[1];
  }
}
for (let j = 0; j < bool_arr.length; j++) {
  if (bool_arr[1]) {
    bool_arr[j] = !bool_arr[2];
  }
}
let final_arr_elem = arr[arr[1] % 5];