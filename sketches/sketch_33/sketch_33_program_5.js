let arr = [9177, 7446.0731, 7237.9505, true, true];
let threshold = 7825;
for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === 'number') {
    if (arr[i] >= threshold) {
      arr[i] = arr[i] * arr[0];
    } else {
      arr[i] = arr[i] + 7804;
    }
  } else {
    arr[i] = arr[i] || arr[4];
  }
}
let sum = 0;
for (let j = 0; j < arr.length; j++) {
  sum += typeof arr[j] === 'number' ? arr[j] : 0;
}