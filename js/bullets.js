import { WORLD_WIDTH, WORLD_HEIGHT } from "./config.js";
import { mouse } from "./input.js";
import { player } from "./player.js";
import { camera } from "./camera.js";
import { hitsAnyWall } from "./collision.js";

export const bullets = [];

function shoot() {
    // Player center in the world
    const startX = player.x + player.width / 2;
    const startY = player.y + player.height / 2;

    // Mouse position in the world = screen position + camera
    const targetX = mouse.x + camera.x;
    const targetY = mouse.y + camera.y;

    let dx = targetX - startX;
    let dy = targetY - startY;
    const length = Math.sqrt(dx * dx + dy * dy);

    if (length === 0) return; // mouse exactly on the player

    // Normalize: direction with length 1
    dx = dx / length;
    dy = dy / length;

    bullets.push({
        x: startX - 3,
        y: startY - 3,
        velocityX: dx,
        velocityY: dy,
        width: 6,
        height: 6,
        speed: 7
    });
}

export function updateBullets() {
    // New click? -> shoot once
    if (mouse.clicked) {
        shoot();
        mouse.clicked = false;
    }

    // Move bullets (backwards, because we remove items from the array)
    for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];

        bullet.x += bullet.velocityX * bullet.speed;
        bullet.y += bullet.velocityY * bullet.speed;

        // Remove bullet if it hits a wall or leaves the world
        if (
            hitsAnyWall(bullet) ||
            bullet.x < 0 ||
            bullet.y < 0 ||
            bullet.x + bullet.width > WORLD_WIDTH ||
            bullet.y + bullet.height > WORLD_HEIGHT
        ) {
            bullets.splice(i, 1);
        }
    }
}

export function drawBullets(ctx) {
    ctx.fillStyle = "black";
    for (const bullet of bullets) {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    }
}
