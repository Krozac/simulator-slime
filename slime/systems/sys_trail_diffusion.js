export class TrailDiffusionSystem {
    constructor(diffuseRate = 0.1) {
        this.diffuseRate = diffuseRate;
    }
    update(trailField) {
        const width = trailField.width;
        const height = trailField.height;
        const src = trailField.field;
        const dst = trailField.nextField;
        for (let y = 1; y < height - 1; y++) {
            for (let x = 1; x < width - 1; x++) {
                const idx = y * width + x;
                let sum = 0;
                sum += src[idx];
                sum += src[idx - 1];
                sum += src[idx + 1];
                sum += src[idx - width];
                sum += src[idx + width];
                const blur = sum / 5;
                dst[idx] = src[idx] * (1 - this.diffuseRate) + blur * this.diffuseRate;
            }
        }
        [trailField.field, trailField.nextField] = [trailField.nextField, trailField.field];
    }
}
