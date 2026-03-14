// experimental/users/sjiangyy/js-ob-test/template_05.js
// Classes, getters/setters, static methods
class Box {
    constructor(v, flag) {
        this._v = v;
        this._flag = flag;
    }

    get value() {
        return arithmetic(this._v, numberLiteral, +, *);
    }

    set value(x) {
        if (relation(x, numberLiteral, >=)) {
            this._v = x;
        }
    }

    toggle() {
        this._flag = logic(this._flag, booleanLiteral, &&, ||);
    }

    static mix(x, y) {
        return arithmetic(x, y, +, -);
    }
}

let bx = new Box(numberLiteral, booleanLiteral);
bx.value = arithmetic(numberLiteral, numberLiteral, +, *);
bx.toggle();

let mixed = Box.mix(numberLiteral, numberLiteral);
console.log(bx.value, mixed);
  