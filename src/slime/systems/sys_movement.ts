import { EntityManager } from "../entities/entityManager.js";
import { HeadingComponent } from "../components/cmp_heading.js";
import { PositionComponent } from "../components/cmp_position.js";

export class MovementSystem {

    update(
        entityManager: EntityManager,
        canvasWidth: number,
        canvasHeight: number,
        dt: number
    ) {

        const entities = entityManager.getEntities();

        for (const [, components] of entities) {

            const heading =
                components.get("Heading") as ReturnType<typeof HeadingComponent>;

            const position =
                components.get("Position") as ReturnType<typeof PositionComponent>;

            if (!position || !heading) continue;

            position.x +=
                Math.cos(heading.angle) *
                heading.speed *
                dt;

            position.y +=
                Math.sin(heading.angle) *
                heading.speed *
                dt;

            if (position.x < 0) {
                position.x = 0;
                heading.angle = Math.PI - heading.angle;
            }
            else if (position.x >= canvasWidth) {
                position.x = canvasWidth - 1;
                heading.angle = Math.PI - heading.angle;
            }

            if (position.y < 0) {
                position.y = 0;
                heading.angle = -heading.angle;
            }
            else if (position.y >= canvasHeight) {
                position.y = canvasHeight - 1;
                heading.angle = -heading.angle;
            }
        }
    }
}