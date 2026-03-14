let obj1 = {
  prop1: 4027.833,
  prop2: true
};
if (obj1.prop2 && false) {
  obj1.prop1 = obj1.prop1 + 6551;
} else {
  obj1.prop3 = stringLiteral;
}
for (let key in obj1) {
  console.log(obj1[key] == 8344.0788 ? 'equal' : 'not equal');
}