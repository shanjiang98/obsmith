class MyClass {
  constructor() {
    this.field1 = 5727;
    this.field2 = true;
  }
  method1() {
    return this.field1 >= 4166.3218 && this.field2;
  }
}
let instance = new MyClass();
if (instance.method1()) {
  instance.field1 = instance.field1 - 1188;
}
console.log(instance.field1);