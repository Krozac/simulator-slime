export function LifetimeComponent(
    age: number = 0,
    maxAge: number = 100
) {
    return {
        age,
        maxAge
    };
}