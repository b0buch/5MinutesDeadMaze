import { WORLD_WIDTH, WORLD_HEIGHT } from "./config.js";
import { canvas } from "./canvas.js";
import { player } from "./player.js";

// Camera (top-left corner of the visible part of the world)
export const camera = {
    x: 0,
    y: 0
};

// Camera follows the player
export function updateCamera() {
    // Player in the center of the screen
    camera.x = player.x + player.width / 2 - canvas.width / 2;
    camera.y = player.y + player.height / 2 - canvas.height / 2;

    // Don't show anything outside the world
    if (camera.x < 0) camera.x = 0;
    if (camera.y < 0) camera.y = 0;
    if (camera.x > WORLD_WIDTH - canvas.width)
        camera.x = WORLD_WIDTH - canvas.width;
    if (camera.y > WORLD_HEIGHT - canvas.height)
        camera.y = WORLD_HEIGHT - canvas.height;
}
