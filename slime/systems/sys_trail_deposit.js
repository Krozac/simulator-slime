export class TrailDepositSystem {
    update(entityManager, trailField) {
        const entities = entityManager.getEntities();
        for (const [entityId, components] of entities) {
            const pos = components.get("Position");
            const emitter = components.get("TrailEmitter");
            if (!pos || !emitter)
                continue;
            trailField.add(pos.x, pos.y, emitter.strength);
        }
        ;
    }
}
