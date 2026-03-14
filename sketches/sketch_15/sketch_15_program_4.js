// experimental/users/sjiangyy/js-ob-test/template_05.js
// Classes, getters/setters, static methods
class Box {
  constructor(v, flag) {
    this._v = v;
    this._flag = flag;
  }
  get value() {
    return this._v * 4773;
  }
  set value(x) {
    if (x >= 6356) {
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
let bx = new Box(8971, false);
bx.value = 714 + 4811.1803;
bx.toggle();
let mixed = Box.mix(141, 2372.3336);
console.log(bx.value, mixed);