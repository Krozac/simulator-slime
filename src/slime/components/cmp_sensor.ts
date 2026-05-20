export function SensorComponent(
    sensorDistance: number = 35,
    sensorAngle: number = Math.PI / 4,
    turnSpeed: number = .7
) {
    return {
        sensorDistance,
        sensorAngle,
        turnSpeed
    };
}