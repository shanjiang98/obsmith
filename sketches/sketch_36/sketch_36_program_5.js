let obj = {
  count: 5107,
  active: true,
  data: [9017, 514]
};
obj.count = obj.count + obj.count;
if (obj.active && obj.count <= 9140) {
  obj.status = ternary(obj.data[0] > obj.data[1], 'rising', 'falling');
  obj.active = obj.active;
} else {
  obj.data.push(obj.count / 2220);
}
let check = obj.data.length >= 3067.1996 && obj.active;