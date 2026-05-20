import { EntityManager } from "../entities/entityManager.js";
import { PositionComponent } from "../components/cmp_position.js";
import { SensorComponent } from "../components/cmp_sensor.js";
import { HeadingComponent } from "../components/cmp_heading.js";

import { TrailField } from "../../helpers/trail_field.js";

export class SensorSystem {
  update(entityManager: EntityManager,trailField : TrailField) {
    const entities = entityManager.getEntities();

    for (const [entityId, components] of entities) {

        const pos = components.get("Position") as ReturnType<typeof PositionComponent>
        const heading = components.get("Heading") as ReturnType<typeof HeadingComponent>
        const sensor = components.get("Sensor") as ReturnType<typeof SensorComponent>

        if (!pos || !heading || !sensor) continue;

        const forwardAngle = heading.angle;

        const leftAngle = forwardAngle  + sensor.sensorAngle;
        const rightAngle = forwardAngle - sensor.sensorAngle;

        const forward = this.sampleTrail(
            trailField,
            pos.x,
            pos.y,
            forwardAngle,
            sensor.sensorDistance
        );

        const left = this.sampleTrail(
            trailField,
            pos.x,
            pos.y,
            leftAngle,
            sensor.sensorDistance
        );

        const right = this.sampleTrail(
            trailField,
            pos.x,
            pos.y,
            rightAngle,
            sensor.sensorDistance
        );

        if (forward > left && forward > right){

        }
        else if( left > right){
            heading.angle += sensor.turnSpeed
        }
        else if (right > left ){
            heading.angle -= sensor.turnSpeed
        }
    };
  }

  sampleTrail(field:TrailField, x:number, y:number, angle:number, distance:number) : number{
    const sx = x + Math.cos(angle) * distance;
    const sy = y + Math.sin(angle) * distance;
    
    return field.get(sx, sy);
  }
}