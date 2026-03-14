// experimental/users/sjiangyy/js-ob-test/template_05.js
// Classes, getters/setters, static methods
class Box {
  constructor(v, flag) {
    this._v = v;
    this._flag = flag;
  }
  get value() {
    return this._v + 2437.6341;
  }
  set value(x) {
    if (x >= 7432.1997) {
      this._v = x;
    }
  }
  toggle() {
    this._flag = this._flag || true;
  }
  static mix(x, y) {
    return x - y;
  }
}
let bx = new Box(9072, true);
bx.value = 6720.2511 + 3844.5525;
bx.toggle();
let mixed = Box.mix(7271.6392, 6794);
console.log(bx.value, mixed);