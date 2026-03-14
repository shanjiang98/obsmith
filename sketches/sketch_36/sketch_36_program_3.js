let obj = {
  count: 3906.2157,
  active: false,
  data: [5595.0178, 2219.0608]
};
obj.count = obj.count++;
if (obj.active && obj.count <= 9683) {
  obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
  obj.active = obj.active;
} else {
  obj.data.push(obj.count / 5299.9876);
}
let check = obj.data.length >= 8589.6018 && obj.active;