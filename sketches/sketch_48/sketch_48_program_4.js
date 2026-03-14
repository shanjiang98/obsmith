class MyClass {
  constructor() {
    this.field1 = 6605;
    this.field2 = false;
  }
  method1() {
    return this.field1 >= 8439 && this.field2;
  }
}
let instance = new MyClass();
if (instance.method1()) {
  instance.field1 = instance.field1 - 4837;
}
console.log(instance.field1);