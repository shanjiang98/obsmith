// experimental/users/sjiangyy/js-ob-test/template_05.js
// Classes, getters/setters, static methods
class Box {
  constructor(v, flag) {
    this._v = v;
    this._flag = flag;
  }
  get value() {
    return this._v + 4404.753;
  }
  set value(x) {
    if (x >= 9864) {
      this._v = x;
    }
  }
  toggle() {
    this._flag = this._flag && true;
  }
  static mix(x, y) {
    return x - y;
  }
}
let bx = new Box(1806.9449, false);
bx.value = 7638 + 1001;
bx.toggle();
let mixed = Box.mix(6878, 8642.4301);
console.log(bx.value, mixed);