import { TrailField } from "../../helpers/trail_field.js";

export class DrawSystem {

    private context: CanvasRenderingContext2D;

    private offscreenCanvas: HTMLCanvasElement;
    private offscreenCtx: CanvasRenderingContext2D;

    private imageData: ImageData;

    private width: number;
    private height: number;

    constructor(
        context: CanvasRenderingContext2D,
        width: number,
        height: number
    ) {

        this.context = context;

        this.width = width;
        this.height = height;

        this.offscreenCanvas = document.createElement("canvas");
        this.offscreenCanvas.width = width;
        this.offscreenCanvas.height = height;

        this.offscreenCtx =
            this.offscreenCanvas.getContext("2d")!;

        this.imageData =
            this.offscreenCtx.createImageData(width, height);
    }

    update(trailField: TrailField) {

        const pixels = this.imageData.data;
        const field = trailField.field;
        console.log(field)

        for (let i = 0; i < field.length; i++) {


            const value = Math.min(field[i], 1);

            const brightness = (value * 255) | 0;

            const idx = i * 4;

            pixels[idx] = brightness;
            pixels[idx + 1] = brightness;
            pixels[idx + 2] = brightness;
            pixels[idx + 3] = 255;
        }

        // write pixels to offscreen texture
        this.offscreenCtx.putImageData(
            this.imageData,
            0,
            0
        );

        // draw scaled texture to screen
        this.context.drawImage(
            this.offscreenCanvas,
            0,
            0
        );
    }
}