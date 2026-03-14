let obj1 = {
  prop1: 7793.3106,
  prop2: false
};
if (obj1.prop2 && true) {
  obj1.prop1 = obj1.prop1 + 4141;
} else {
  obj1.prop3 = stringLiteral;
}
for (let key in obj1) {
  console.log(obj1[key] == 7317.8825 ? 'equal' : 'not equal');
}