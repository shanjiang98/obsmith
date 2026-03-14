let obj = {
  count: 9401,
  active: false,
  data: [5394, 8837.0762]
};
obj.count = obj.count + obj.count;
if (obj.active && obj.count <= 8748) {
  obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
  obj.active = obj.active;
} else {
  obj.data.push(obj.count / 7725.8728);
}
let check = obj.data.length >= 1 && obj.active;