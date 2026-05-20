export class TrailField {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.field = new Float32Array(width * height);
        this.nextField = new Float32Array(width * height);
    }
    index(x, y) {
        return y * this.width + x;
    }
    get(x, y) {
        const ix = x | 0;
        const iy = y | 0;
        if (ix < 0 || iy < 0 ||
            ix >= this.width ||
            iy >= this.height)
            return 0;
        return this.field[iy * this.width + ix];
    }
    set(x, y, value) {
        const ix = x | 0;
        const iy = y | 0;
        if (ix < 0 ||
            iy < 0 ||
            ix >= this.width ||
            iy >= this.height) {
            return;
        }
        this.field[this.index(ix, iy)] = value;
    }
    add(x, y, value) {
        const ix = x | 0;
        const iy = y | 0;
        if (ix < 0 ||
            iy < 0 ||
            ix >= this.width ||
            iy >= this.height) {
            return;
        }
        this.field[this.index(ix, iy)] += value;
    }
}
