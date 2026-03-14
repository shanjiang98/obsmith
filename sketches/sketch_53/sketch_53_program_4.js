// Template 3
let data = [3960, true, true, "hello", 4];
let a = 8201.9857;
let b = false;
let filteredData = data.filter(x => x <= a);
let mappedData = filteredData.map(x => {
  if (b) {
    return x * 4167;
  }
  return x / data[0];
});