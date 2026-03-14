// experimental/users/sjiangyy/js-ob-test/template_05.js
// Classes, getters/setters, static methods
class Box {
  constructor(v, flag) {
    this._v = v;
    this._flag = flag;
  }
  get value() {
    return this._v * 7899.6319;
  }
  set value(x) {
    if (x >= 1050.2775) {
      this._v = x;
    }
  }
  toggle() {
    this._flag = this._flag && true;
  }
  static mix(x, y) {
    return x + y;
  }
}
let bx = new Box(5009, true);
bx.value = 4688 + 4490;
bx.toggle();
let mixed = Box.mix(7157, 6347.0657);
console.log(bx.value, mixed);