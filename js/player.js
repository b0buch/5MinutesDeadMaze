import { WORLD_WIDTH, WORLD_HEIGHT } from "./config.js";
import { keys } from "./input.js";
import { hitsAnyWall } from "./collision.js";

// Player (position in the world)
export const player = {
    x: 140,
    y: 140,
    width: 20,
    height: 10,
    speed: 1.5,
    hp: 3
};

export function updatePlayer() {
    // 1. Calculate movement
    let moveX = 0;
    let moveY = 0;

    if (keys["w"]) moveY -= player.speed;
    if (keys["s"]) moveY += player.speed;
    if (keys["a"]) moveX -= player.speed;
    if (keys["d"]) moveX += player.speed;

    // Same speed diagonally
    if (moveX !== 0 && moveY !== 0) {
        moveX *= 0.7071;
        moveY *= 0.7071;
    }

    // 2. Move on X, undo if it hits a wall
    const oldX = player.x;
    player.x += moveX;
    if (hitsAnyWall(player)) player.x = oldX;

    // 3. Move on Y, undo if it hits a wall
    const oldY = player.y;
    player.y += moveY;
    if (hitsAnyWall(player)) player.y = oldY;

    // Limit for player (world borders, not canvas!)
    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.width > WORLD_WIDTH)
        player.x = WORLD_WIDTH - player.width;
    if (player.y + player.height > WORLD_HEIGHT)
        player.y = WORLD_HEIGHT - player.height;
}

export function drawPlayer(ctx) {
    ctx.fillStyle = "white";
    ctx.fillRect(player.x, player.y, player.width, player.height);
}
