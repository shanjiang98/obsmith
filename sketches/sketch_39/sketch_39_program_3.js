let nums = [2193.8419, 553, 2761.3863, 5119.1438];
let threshold = 8012.6058;
let includeZeros = true;
let doubled = nums.map(n => n * 2);
let filtered = doubled.filter(n => {
  return n >= threshold && (includeZeros || n !== 0);
});
let finalLength = filtered.length;
let isEmpty = finalLength === 0;