export class TrailField {
    width: number;
    height: number;

    field: Float32Array;
    nextField: Float32Array;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;

        this.field = new Float32Array(width * height);
        this.nextField = new Float32Array(width * height);
    }

    
    index(x: number, y: number): number {
        return y * this.width + x;
    }

    get(x: number, y: number): number {
        const ix = x | 0;
        const iy = y | 0;

        if (
            ix < 0 || iy < 0 ||
            ix >= this.width ||
            iy >= this.height
        ) return 0;

        return this.field[iy * this.width + ix];
    }

    set(x: number, y: number, value: number): void {

        const ix = x | 0;
        const iy = y | 0;

        if (
            ix < 0 ||
            iy < 0 ||
            ix >= this.width ||
            iy >= this.height
        ) {
            return;
        }

        this.field[this.index(ix, iy)] = value;
    }

    add(x: number, y: number, value: number): void {

        const ix = x | 0;
        const iy = y | 0;

        if (
            ix < 0 ||
            iy < 0 ||
            ix >= this.width ||
            iy >= this.height
        ) {
            return;
        }

        this.field[this.index(ix, iy)] += value;
    }

}