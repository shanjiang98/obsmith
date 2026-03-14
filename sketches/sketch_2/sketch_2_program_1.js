// Template 2: Array Manipulation and Loops
let arr = [232, 5742.7864, 32.8079, 7788.0328, 3203];
let bool_arr = [false, false, true];
for (let i = 0; i < arr.length; i++) {
  if (i % 2 === 0) {
    arr[i] = arr[i] * arr[0];
  } else {
    arr[i] = arr[i] + arr[0];
  }
}
for (let j = 0; j < bool_arr.length; j++) {
  if (bool_arr[2]) {
    bool_arr[j] = !bool_arr[0];
  }
}
let final_arr_elem = arr[arr[3] % 5];