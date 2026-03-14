let obj1 = {
  prop1: 742.4916,
  prop2: true
};
if (obj1.prop2 && true) {
  obj1.prop1 = obj1.prop1 * 9536;
} else {
  obj1.prop3 = stringLiteral;
}
for (let key in obj1) {
  console.log(obj1[key] == 6357.2875 ? 'equal' : 'not equal');
}