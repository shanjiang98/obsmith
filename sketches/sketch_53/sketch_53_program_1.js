// Template 3
let data = [5704, true, true, "hello", 4];
let a = 6332;
let b = false;
let filteredData = data.filter(x => x <= a);
let mappedData = filteredData.map(x => {
  if (b) {
    return x * 1933.8539;
  }
  return x / a;
});