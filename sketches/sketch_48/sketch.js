class MyClass { constructor() { this.field1 = numberLiteral; this.field2 = booleanLiteral; }
method1() { return relation(this.field1, numberLiteral, >=) && this.field2; } }

let instance = new MyClass(); if (instance.method1()) { instance.field1 = arithmetic(instance.field1, numberLiteral, -); } console.log(instance.field1);