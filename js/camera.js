import { WORLD_WIDTH, WORLD_HEIGHT, ZOOM } from "./config.js";
import { canvas } from "./canvas.js";
import { player } from "./player.js";
import { mouse } from "./input.js";


const viewWidth = canvas.width / ZOOM;
const viewHeight = canvas.height / ZOOM;
// Camera (top-left corner of the visible part of the world)
export const camera = {
    x: 0,
    y: 0
};

// Camera follows the player
export function updateCamera() {
    // Player in the center of the screen
    camera.x = player.x + player.width / 2 - viewWidth / 2;
    camera.y = player.y + player.height / 2 - viewHeight / 2;

    // Don't show anything outside the world
    if (camera.x < 0) camera.x = 0;
    if (camera.y < 0) camera.y = 0;
    if (camera.x > WORLD_WIDTH - viewWidth)
        camera.x = WORLD_WIDTH - viewWidth;
    if (camera.y > WORLD_HEIGHT - viewHeight)
        camera.y = WORLD_HEIGHT - viewHeight;
}

export function getMouseWorld(){
    return{
        x: mouse.x / ZOOM + camera.x,
        y: mouse.y / ZOOM + camera.y
    };
}