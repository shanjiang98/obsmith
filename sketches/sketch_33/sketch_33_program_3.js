let arr = [705.3205, 2291.7706, 6752.6473, true, true];
let threshold = 8985;
for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === 'number') {
    if (arr[i] >= threshold) {
      arr[i] = arr[i]++;
    } else {
      arr[i] = arr[i] + 6182;
    }
  } else {
    arr[i] = arr[i] || arr[3];
  }
}
let sum = 0;
for (let j = 0; j < arr.length; j++) {
  sum += typeof arr[j] === 'number' ? arr[j] : 0;
}