let nums = [4263.0698, 8629.7453, 8988.3408, 4773.7425];
let threshold = 9845.3487;
let includeZeros = false;
let doubled = nums.map(n => n * 2);
let filtered = doubled.filter(n => {
  return n >= threshold && (includeZeros || n !== 0);
});
let finalLength = filtered.length;
let isEmpty = finalLength === 0;