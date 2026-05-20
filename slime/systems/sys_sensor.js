export class SensorSystem {
    update(entityManager, trailField) {
        const entities = entityManager.getEntities();
        for (const [entityId, components] of entities) {
            const pos = components.get("Position");
            const heading = components.get("Heading");
            const sensor = components.get("Sensor");
            if (!pos || !heading || !sensor)
                continue;
            const forwardAngle = heading.angle;
            const leftAngle = forwardAngle + sensor.sensorAngle;
            const rightAngle = forwardAngle - sensor.sensorAngle;
            const forward = this.sampleTrail(trailField, pos.x, pos.y, forwardAngle, sensor.sensorDistance);
            const left = this.sampleTrail(trailField, pos.x, pos.y, leftAngle, sensor.sensorDistance);
            const right = this.sampleTrail(trailField, pos.x, pos.y, rightAngle, sensor.sensorDistance);
            if (forward > left && forward > right) {
            }
            else if (left > right) {
                heading.angle += sensor.turnSpeed;
            }
            else if (right > left) {
                heading.angle -= sensor.turnSpeed;
            }
        }
        ;
    }
    sampleTrail(field, x, y, angle, distance) {
        const sx = x + Math.cos(angle) * distance;
        const sy = y + Math.sin(angle) * distance;
        return field.get(sx, sy);
    }
}
