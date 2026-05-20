import { EntityManager } from "../entities/entityManager.js";
import { PositionComponent } from "../components/cmp_position.js";
import { TrailEmitterComponent } from "../components/cmp_trail_emitter.js";

import { TrailField } from "../../helpers/trail_field.js";

export class TrailDepositSystem {
  update(entityManager: EntityManager,trailField : TrailField) {
    const entities = entityManager.getEntities();

    for (const [entityId, components] of entities) {

        const pos = components.get("Position") as ReturnType<typeof PositionComponent>
        const emitter = components.get("TrailEmitter") as ReturnType<typeof TrailEmitterComponent>

        if (!pos || ! emitter) continue;

        trailField.add(
            pos.x,
            pos.y,
            emitter.strength
        )
    };
  }
}