let arr = [6550.1919, 2985.7923, 431.9284, true, false];
let threshold = 6281.3856;
for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === 'number') {
    if (arr[i] >= threshold) {
      arr[i] = arr[i] * arr[1];
    } else {
      arr[i] = arr[i] + 7255;
    }
  } else {
    arr[i] = arr[i] || arr[4];
  }
}
let sum = 0;
for (let j = 0; j < arr.length; j++) {
  sum += typeof arr[j] === 'number' ? arr[j] : 0;
}