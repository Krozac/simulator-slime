import { TrailField } from "../../helpers/trail_field";

export class TrailEvaporationSystem {

    evaporationRate: number;

    constructor(evaporationRate: number = 0.35) {
        this.evaporationRate = evaporationRate;
    }

    update(trailField: TrailField, dt: number) {

        const field = trailField.field;

        const decay = 1 - this.evaporationRate * dt;

        for (let i = 0; i < field.length; i++) {
            field[i] *= decay;
        }
    }
}