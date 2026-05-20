import { EntityManager } from './entities/entityManager.js';
import { SlimeEntity } from './entities/ent_slime.js';
import { DrawSystem } from './systems/sys_draw.js';
import { InputState } from './components/tgs_cursor.js';
import { SensorSystem } from './systems/sys_sensor.js';
import { TrailDepositSystem } from './systems/sys_trail_deposit.js';
import { TrailDiffusionSystem } from './systems/sys_trail_diffusion.js';
import { TrailEvaporationSystem } from './systems/sys_trail_evaporation.js';
import { TrailField } from '../helpers/trail_field.js';
import { GameLoop } from "./gameloop.js";
import { MovementSystem } from './systems/sys_movement.js';
let entityManager;
let sensorSystem;
let trailDepositSystem;
let trailDiffusionSystem;
let trailEvaporationSystem;
let movementSystem;
let field;
let drawSystem;
let cursorSystem;
let canvas;
let ctx;
let rafId = null;
let resizeHandler = null;
let running = false;
const WORLD_WIDTH = 700;
const WORLD_HEIGHT = 500;
let fpsEl = null;
function resizeCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}
function applyLetterbox(ctx, canvas) {
    const scale = Math.min(canvas.width / WORLD_WIDTH, canvas.height / WORLD_HEIGHT);
    const offsetX = (canvas.width - WORLD_WIDTH * scale) / 2;
    const offsetY = (canvas.height - WORLD_HEIGHT * scale) / 2;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, offsetX, offsetY);
}
export function createSim(context, options = {}) {
    function init() {
        var _a;
        ctx = context;
        canvas = context.canvas;
        entityManager = new EntityManager();
        sensorSystem = new SensorSystem();
        trailDepositSystem = new TrailDepositSystem();
        trailDiffusionSystem = new TrailDiffusionSystem();
        trailEvaporationSystem = new TrailEvaporationSystem();
        movementSystem = new MovementSystem();
        drawSystem = new DrawSystem(ctx, WORLD_WIDTH, WORLD_HEIGHT);
        field = new TrailField(WORLD_WIDTH, WORLD_HEIGHT);
        resizeCanvas(canvas);
        resizeHandler = () => resizeCanvas(canvas);
        window.addEventListener('resize', resizeHandler);
        running = true;
        let count = options.slime_count ? options.slime_count : 500;
        for (let i = 0; i < count; i++) {
            const slimeEntity = new SlimeEntity(entityManager, Math.random() * WORLD_WIDTH, Math.random() * WORLD_HEIGHT);
        }
        console.log(entityManager.getEntities());
        canvas.addEventListener("mousemove", (e) => {
            const rect = canvas.getBoundingClientRect();
            const screenX = e.clientX - rect.left;
            const screenY = e.clientY - rect.top;
            const scale = Math.min(canvas.width / WORLD_WIDTH, canvas.height / WORLD_HEIGHT);
            const offsetX = (canvas.width - WORLD_WIDTH * scale) / 2;
            const offsetY = (canvas.height - WORLD_HEIGHT * scale) / 2;
            // ⭐ convert to world space
            InputState.mouseX = (screenX - offsetX) / scale;
            InputState.mouseY = (screenY - offsetY) / scale;
        });
        if (options.show_fps) {
            fpsEl = document.createElement("p");
            fpsEl.style.position = "absolute";
            fpsEl.style.top = "8px";
            fpsEl.style.left = "8px";
            fpsEl.style.margin = "0";
            fpsEl.style.padding = "4px 6px";
            fpsEl.style.background = "rgba(0,0,0,0.5)";
            fpsEl.style.color = "#0f0";
            fpsEl.style.fontFamily = "monospace";
            fpsEl.style.fontSize = "12px";
            fpsEl.style.pointerEvents = "none";
            fpsEl.textContent = "FPS: --";
            fpsEl.style.zIndex = "100";
            (_a = canvas.parentElement) === null || _a === void 0 ? void 0 : _a.appendChild(fpsEl);
        }
    }
    function start() {
        if (!running)
            return;
        GameLoop.start({
            targetFps: 60,
            onUpdate: (dt) => {
                if (fpsEl) {
                    fpsEl.textContent = `FPS: ${GameLoop.getFps()}`;
                }
                sensorSystem.update(entityManager, field);
                movementSystem.update(entityManager, WORLD_WIDTH, WORLD_HEIGHT, dt);
                trailDepositSystem.update(entityManager, field);
                trailDiffusionSystem.update(field);
                trailEvaporationSystem.update(field, dt);
            },
            onRender: () => {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                applyLetterbox(ctx, canvas);
                drawSystem.update(field);
            },
        });
    }
    function stop() {
        running = false;
        // stop the fixed game loop
        GameLoop.stop();
        // remove resize listener
        if (resizeHandler) {
            window.removeEventListener('resize', resizeHandler);
            resizeHandler = null;
        }
        // optional: clear canvas
        if (ctx && canvas) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        if (fpsEl) {
            fpsEl.remove();
            fpsEl = null;
        }
    }
    return { init, start, stop };
}
