// Template 2: Array Manipulation and Loops
let arr = [3595.1423, 9153.7848, 4302.6082, 8136.0882, 9791];
let bool_arr = [true, false, true];
for (let i = 0; i < arr.length; i++) {
  if (i % 2 === 0) {
    arr[i] = arr[i] * arr[3];
  } else {
    arr[i] = arr[i] + arr[4];
  }
}
for (let j = 0; j < bool_arr.length; j++) {
  if (bool_arr[1]) {
    bool_arr[j] = !bool_arr[0];
  }
}
let final_arr_elem = arr[arr[4] % 5];