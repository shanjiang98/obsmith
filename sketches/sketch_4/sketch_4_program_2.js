// Template 4: Object Properties and Methods
let obj = {
  prop1: 9210,
  prop2: false,
  prop3: {
    nested_prop: 8107.3527
  },
  action: function () {
    if (this.prop2) {
      this.prop1 = this.prop1 + this.prop3.nested_prop;
    } else {
      this.prop1 = this.prop1 - this.prop3.nested_prop;
    }
  }
};
obj.action();
if (obj.prop2) {
  obj.prop2 = !obj.prop2;
  obj.action();
}
let final_prop = obj.prop1;