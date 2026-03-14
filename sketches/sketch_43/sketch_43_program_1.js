let obj1 = {
  prop1: 4412,
  prop2: true
};
if (obj1.prop2 && false) {
  obj1.prop1 = obj1.prop1 * 5784.5675;
} else {
  obj1.prop3 = stringLiteral;
}
for (let key in obj1) {
  console.log(obj1[key] == 5243 ? 'equal' : 'not equal');
}