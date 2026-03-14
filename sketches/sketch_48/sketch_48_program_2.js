class MyClass {
  constructor() {
    this.field1 = 8796.2118;
    this.field2 = false;
  }
  method1() {
    return this.field1 >= 4672 && this.field2;
  }
}
let instance = new MyClass();
if (instance.method1()) {
  instance.field1 = instance.field1 - 3961;
}
console.log(instance.field1);