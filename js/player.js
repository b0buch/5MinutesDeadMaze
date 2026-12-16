import { WORLD_WIDTH, WORLD_HEIGHT } from "./config.js";
import { keys } from "./input.js";
import { hitsAnyWall } from "./collision.js";
import { fillCircle } from "./canvas.js";

// Player (position in the world)
export const player = {
    x: 140,
    y: 140,
    width: 20,
    height: 20,
    angle: 0,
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
    ctx.save();
    ctx.translate(player.x + player.width / 2, player.y + player.height / 2);
    ctx.rotate(player.angle);

    // Gun (forward)
    ctx.fillStyle = "#2b2b2b";
    ctx.fillRect(6, -3, 20, 6);

    // Hands on the gun
    ctx.fillStyle = "#e0b48a";
    fillCircle(ctx, 10, -4, 3);
    fillCircle(ctx, 16, 3, 3);

    // Shoulders (wide to the sides)
    ctx.fillStyle = "#3a6ea5";
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = "#8a5a2b"; // hair
    fillCircle(ctx, 0, 0, 7);

    ctx.restore();
}
