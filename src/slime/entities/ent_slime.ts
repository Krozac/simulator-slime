import { HeadingComponent } from "../components/cmp_heading.js";
import { PositionComponent } from "../components/cmp_position.js";
import { SensorComponent } from "../components/cmp_sensor.js";
import { TrailEmitterComponent } from "../components/cmp_trail_emitter.js";
import { SpeciesComponent } from "../components/cpm_species.js";
import { EntityManager } from "./entityManager.js";

export class SlimeEntity{
    entityId: number;

    constructor(entityManager: EntityManager, x: number, y: number) {
        this.entityId = entityManager.createEntity();
        entityManager.addComponent(this.entityId, 'Position', PositionComponent(x, y));
        entityManager.addComponent(this.entityId, 'Heading', HeadingComponent(Math.random() * Math.PI * 2,110));
        entityManager.addComponent(this.entityId, 'Sensor', SensorComponent())
        entityManager.addComponent(this.entityId, 'TrailEmitter', TrailEmitterComponent(1))
        entityManager.addComponent(this.entityId, 'Species', SpeciesComponent(0,"white"))
    }
}