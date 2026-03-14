let nums = [5421, 4058.2219, 2927.9108, 8250.5897];
let threshold = 3398.4341;
let includeZeros = false;
let doubled = nums.map(n => n * 2);
let filtered = doubled.filter(n => {
  return n >= threshold && (includeZeros || n !== 0);
});
let finalLength = filtered.length;
let isEmpty = finalLength === 0;