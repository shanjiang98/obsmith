// Template 3
let data = [6540, true, true, "hello", 4];
let a = 4137;
let b = false;
let filteredData = data.filter(x => x <= a);
let mappedData = filteredData.map(x => {
  if (b) {
    return x * 3693;
  }
  return x / a;
});