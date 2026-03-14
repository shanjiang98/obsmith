let arr = [6381.4062, 9671, 9808.5983, false, false];
let threshold = 5460.9312;
for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === 'number') {
    if (arr[i] >= threshold) {
      arr[i] = arr[i]++;
    } else {
      arr[i] = arr[i] + 345;
    }
  } else {
    arr[i] = arr[i] || arr[3];
  }
}
let sum = 0;
for (let j = 0; j < arr.length; j++) {
  sum += typeof arr[j] === 'number' ? arr[j] : 0;
}