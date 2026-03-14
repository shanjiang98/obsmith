let obj = {
  count: 2142.8506,
  active: true,
  data: [4989.6854, 7366]
};
obj.count = obj.count + obj.count;
if (obj.active && obj.count <= 5860) {
  obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
  obj.active = obj.active;
} else {
  obj.data.push(obj.count / 9528);
}
let check = obj.data.length >= 5281 && obj.active;