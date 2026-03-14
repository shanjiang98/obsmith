// Template 4: Object Properties and Methods
let obj = {
  prop1: 8477,
  prop2: true,
  prop3: {
    nested_prop: 5898.5562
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