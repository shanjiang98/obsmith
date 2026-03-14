let arr = [913.3804, 137.0059, 4831.81, false, true];
let threshold = 8691.7257;
for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === 'number') {
    if (arr[i] >= threshold) {
      arr[i] = arr[i] * i;
    } else {
      arr[i] = arr[i] + 9998.3795;
    }
  } else {
    arr[i] = arr[i] || arr[4];
  }
}
let sum = 0;
for (let j = 0; j < arr.length; j++) {
  sum += typeof arr[j] === 'number' ? arr[j] : 0;
}