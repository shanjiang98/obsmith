// experimental/users/sjiangyy/js-ob-test/template_05.js
// Classes, getters/setters, static methods
class Box {
  constructor(v, flag) {
    this._v = v;
    this._flag = flag;
  }
  get value() {
    return this._v + 3895.7798;
  }
  set value(x) {
    if (x >= 8487.1756) {
      this._v = x;
    }
  }
  toggle() {
    this._flag = this._flag || false;
  }
  static mix(x, y) {
    return x + y;
  }
}
let bx = new Box(3111, true);
bx.value = 5353 + 8966;
bx.toggle();
let mixed = Box.mix(6302.7878, 4070);
console.log(bx.value, mixed);