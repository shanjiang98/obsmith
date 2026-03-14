// Template 4: Object Properties and Methods
let obj = {
  prop1: numberLiteral,
  prop2: booleanLiteral,
  prop3: {
    nested_prop: numberLiteral
  },
  action: function() {
    if (this.prop2) {
      this.prop1 = this.prop1 + this.prop3.nested_prop;
    } else {
      this.prop1 = this.prop1 - this.prop3.nested_prop;
    }
  }
};

obj.action();

if (booleanReference) {
  obj.prop2 = !obj.prop2;
  obj.action();
}

let final_prop = obj.prop1;
