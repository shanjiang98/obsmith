// Template 3
let data = [7971, true, true, "hello", 4];
let a = 1050;
let b = true;
let filteredData = data.filter(x => x <= a);
let mappedData = filteredData.map(x => {
  if (b) {
    return x * 2971;
  }
  return x / data[4];
});