class MyClass {
  constructor() {
    this.field1 = 1566.088;
    this.field2 = true;
  }
  method1() {
    return this.field1 >= 1483 && this.field2;
  }
}
let instance = new MyClass();
if (instance.method1()) {
  instance.field1 = instance.field1 - 8136;
}
console.log(instance.field1);