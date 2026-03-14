class MyClass {
  constructor() {
    this.field1 = 531.5945;
    this.field2 = true;
  }
  method1() {
    return this.field1 >= 8218.2905 && this.field2;
  }
}
let instance = new MyClass();
if (instance.method1()) {
  instance.field1 = instance.field1 - 926;
}
console.log(instance.field1);