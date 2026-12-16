import { WORLD_WIDTH, WORLD_HEIGHT, ZOOM, SHOOT_COOLDOWN } from "./config.js";
import { mouse } from "./input.js";
import { player } from "./player.js";
import { camera } from "./camera.js";
import { hitsAnyWall } from "./collision.js";
import { enemies } from "./enemies.js";
import { collision } from "./collision.js";

export let score = 0;

export const bullets = [];

let lastShotTime = -Infinity;

function shoot() {
    // Player center in the world
    const startX = player.x + player.width / 2;
    const startY = player.y + player.height / 2;

    // Mouse position in the world = screen position + camera
    const targetX = mouse.x / ZOOM + camera.x;
    const targetY = mouse.y / ZOOM + camera.y;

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
        if(performance.now() - lastShotTime >= SHOOT_COOLDOWN){
            shoot();
            lastShotTime = performance.now();
        }
        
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
            continue;
        }

        for (let j = enemies.length - 1; j >= 0; j--){
            if(collision(bullet, enemies[j])){
                enemies.splice(j, 1);
                bullets.splice(j, 1);
                score++
                break;
            }
        }
    }
}

export function drawBullets(ctx) {
    ctx.fillStyle = "black";
    for (const bullet of bullets) {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    }
}
