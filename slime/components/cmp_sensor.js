export function SensorComponent(sensorDistance = 35, sensorAngle = Math.PI / 4, turnSpeed = .7) {
    return {
        sensorDistance,
        sensorAngle,
        turnSpeed
    };
}
