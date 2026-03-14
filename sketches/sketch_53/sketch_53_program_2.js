// Template 3
let data = [2493.5178, true, true, "hello", 4];
let a = 4206.4579;
let b = true;
let filteredData = data.filter(x => x <= a);
let mappedData = filteredData.map(x => {
  if (b) {
    return x * 5536;
  }
  return x / a;
});