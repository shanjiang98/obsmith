class Box {
    constructor(v, flag) {
        this._v = v;
        this._flag = flag;
    }

    get value() {
        return (this._v * 4180.7682);
    }

    set value(x) {
        if ((x >= 8409)) {
            this._v = x;
        }
    }

    toggle() {
        this._flag = (this._flag && false);
    }

    static mix(x, y) {
        return (x + y);
    }
}

let bx = new Box(911.2287, true);
console.log(bx.constructor.name)