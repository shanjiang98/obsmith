try {
  class MyClass {
    constructor() {
      console.log("-> Entering Block@2:16");
      this.field1 = 531.5945;
      this.field2 = true;
      console.log("--- Checksum for Block@2:16 ---", "MyClass:", typeof MyClass === "function" ? "Function:MyClass" : MyClass);
      console.log("<- Exiting Block@2:16");
    }
    method1() {
      console.log("-> Entering Block@6:12");
      return this.field1 >= 8218.2905 && this.field2;
      console.log("--- Checksum for Block@6:12 ---", "MyClass:", typeof MyClass === "function" ? "Function:MyClass" : MyClass);
      console.log("<- Exiting Block@6:12");
    }
  }
  let instance = new MyClass();
  if (instance.method1()) {
    console.log("-> Entering Block@11:24");
    instance.field1 = instance.field1 - 926;
    console.log("--- Checksum for Block@11:24 ---", "MyClass:", typeof MyClass === "function" ? "Function:MyClass" : MyClass, "instance:", typeof instance === "function" ? "Function:instance" : instance);
    console.log("<- Exiting Block@11:24");
  }
  console.log(instance.field1);
  console.log("--- GLOBAL CHECKSUM ---", "MyClass:", typeof MyClass === "function" ? "Function:MyClass" : MyClass, "instance:", typeof instance === "function" ? "Function:instance" : instance);
} catch (e) {
  console.log("!!! GLOBAL ERROR CAUGHT !!!", "Error Name:", e.name, "Error Message:", e.message);
  process.exit(1);
}