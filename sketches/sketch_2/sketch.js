// Template 2: Array Manipulation and Loops
let arr = [numberLiteral, numberLiteral, numberLiteral, numberLiteral, numberLiteral];
let bool_arr = [booleanLiteral, booleanLiteral, booleanLiteral];

for (let i = 0; i < arr.length; i++) {
  if (i % 2 === 0) {
    arr[i] = arr[i] * numberReference;
  } else {
    arr[i] = arr[i] + numberReference;
  }
}

for (let j = 0; j < bool_arr.length; j++) {
  if (booleanReference) {
    bool_arr[j] = !booleanReference;
  }
}

let final_arr_elem = arr[numberReference % 5];
