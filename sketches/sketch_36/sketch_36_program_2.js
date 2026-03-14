let obj = {
  count: 3794.042,
  active: true,
  data: [2760, 1197.5131]
};
obj.count = obj.count + obj.count;
if (obj.active && obj.count <= 7730) {
  obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
  obj.active = obj.active;
} else {
  obj.data.push(obj.count / 1623);
}
let check = obj.data.length >= 8258 && obj.active;