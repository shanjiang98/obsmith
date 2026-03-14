let nums = [7949.0047, 8841.7337, 8018.0032, 3912.0771];
let threshold = 6637.0575;
let includeZeros = false;
let doubled = nums.map(n => n * 2);
let filtered = doubled.filter(n => {
  return n >= threshold && (includeZeros || n !== 0);
});
let finalLength = filtered.length;
let isEmpty = finalLength === 0;