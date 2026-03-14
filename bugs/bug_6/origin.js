let arr = [5250, 3061.6074, 3545.6366, 1929, 7634.8365];
let bool_arr = [true, false, true];
for (let i = 0; i < arr.length; i++) {
    if (i % 2 === 0) {
        arr[i] = arr[i] * j;
    } else {
        arr[i] = arr[i] + arr[2];
    }
}
for (let j = 0; j < bool_arr.length; j++) {
    if (bool_arr[1]) {
        bool_arr[j] = !bool_arr[2];
    }
}
let final_arr_elem = arr[j % 5];
console.log(j)

//lose exception info