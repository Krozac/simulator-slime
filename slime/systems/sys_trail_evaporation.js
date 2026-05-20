export class TrailEvaporationSystem {
    constructor(evaporationRate = 0.35) {
        this.evaporationRate = evaporationRate;
    }
    update(trailField, dt) {
        const field = trailField.field;
        const decay = 1 - this.evaporationRate * dt;
        for (let i = 0; i < field.length; i++) {
            field[i] *= decay;
        }
    }
}
