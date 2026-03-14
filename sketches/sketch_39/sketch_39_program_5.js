let nums = [3774.8198, 9662.3701, 769, 7627];
let threshold = 1567;
let includeZeros = false;
let doubled = nums.map(n => n * 2);
let filtered = doubled.filter(n => {
  return n >= threshold && (includeZeros || n !== 0);
});
let finalLength = filtered.length;
let isEmpty = finalLength === 0;