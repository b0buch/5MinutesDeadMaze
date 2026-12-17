import { TILE, SPAWN_INTERVAL, SPAWN_FACTOR, MIN_SPAWN_INTERVAL } from "./config.js";
import { player } from "./player.js";
import { collision, hitsAnyWall } from "./collision.js";
import { MAP } from "./map.js";
import { distances, DIRECTIONS } from "./pathfinding.js";
import { fillCircle } from "./canvas.js";
import { getMinute } from "./timer.js";

export const enemies = [];

function spawnEnemy(x, y){
    enemies.push({
        x: x,
        y: y,
        width: 24,
        height: 24,
        angle: 0,
        speed: 1 + Math.random() * 0.7
    });
}

let lastSpawnTime = performance.now();

function getSpawnInterval(){
    const interval = SPAWN_INTERVAL * Math.pow(SPAWN_FACTOR, getMinute());
    return Math.max(interval, MIN_SPAWN_INTERVAL);
}

function spawnRandomEnemy() {
    while(true){
        // Random cell
        const row = Math.floor(Math.random() * MAP.length);
        const col = Math.floor(Math.random() * MAP[0].length);

        if (MAP[row][col] !== "."){
            continue;
        }

        // cell center 
        const x = col * TILE + TILE / 2 - 12;
        const y = row * TILE + TILE / 2 - 12;

        // Distance to player
        
        const dx = x - player.x;
        const dy = y - player.y;
        if(Math.sqrt(dx * dx + dy * dy) < 200){
            continue;
        }

        spawnEnemy(x, y); 
        return;
    }
}


export function updateEnemies(){

    if(performance.now() - lastSpawnTime > getSpawnInterval()){
        spawnRandomEnemy();
        lastSpawnTime = performance.now();
    }

    for(const enemy of enemies){
        // Direktion
        const startX = enemy.x + enemy.width / 2;
        const startY = enemy.y + enemy.height / 2;
        
        // Enemy cell
        const col = Math.floor(startX / TILE);
        const row = Math.floor(startY / TILE);

        let targetX = player.x + player.width / 2;
        let targetY = player.y + player.height / 2;

        const myDist = distances[row][col];
        let bestDist = myDist;

        if (myDist > 0){
            for (const [dCol, dRow] of DIRECTIONS){
                const nCol = col + dCol;
                const nRow = row + dRow;

                const d = distances[nRow][nCol];

                if (d !== -1 && d < bestDist){
                    bestDist = d;
                    targetX = nCol * TILE + TILE / 2;
                    targetY = nRow * TILE + TILE / 2;
                }
            }
        }

        let dx = targetX - startX;
        let dy = targetY - startY;
        const length = Math.sqrt(dx * dx + dy * dy);

        if (length === 0) continue;

        // Normalize: direction with length 1
        dx = dx / length;
        dy = dy / length;

        enemy.angle = Math.atan2(dy, dx);

        //Movement        
        // Move on X, undo if it hits a wall
        const oldX = enemy.x;
        enemy.x += dx * enemy.speed;
        if (hitsAnyWall(enemy)) enemy.x = oldX;
        
        // Move on Y, undo if it hits a wall
        const oldY = enemy.y;
        enemy.y += dy * enemy.speed;
        if (hitsAnyWall(enemy)) enemy.y = oldY;
    }

    for (let i = enemies.length - 1; i >= 0; i--){
        if(collision(enemies[i], player)){
            player.hp--
            enemies.splice(i, 1);
        }
    }
}

export function drawEnemies(ctx) {
    for (const enemy of enemies) {
        // Small sway, so zombies look like they stumble
        const sway = Math.sin(performance.now() / 150 + enemy.x) * 0.15;

        ctx.save();
        ctx.translate(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);
        ctx.rotate(enemy.angle + sway);

        // Arms reaching forward
        ctx.fillStyle = "#4f7d3a";
        ctx.fillRect(2, -12, 16, 5);
        ctx.fillRect(2, 7, 16, 5);

        // Torn shirt
        ctx.fillStyle = "#6b5a4a";
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = "#7fb069";
        fillCircle(ctx, 0, 0, 8);

        // Red eyes (looking forward)
        ctx.fillStyle = "red";
        ctx.fillRect(4, -4, 2, 2);
        ctx.fillRect(4, 2, 2, 2);

        ctx.restore();
    }
}

export function drawEnemyPaths(ctx) {
    ctx.strokeStyle = "rgba(255, 0, 0, 0.7)";
    ctx.lineWidth = 3;

    for (const enemy of enemies) {
        let col = Math.floor((enemy.x + enemy.width / 2) / TILE);
        let row = Math.floor((enemy.y + enemy.height / 2) / TILE);

        ctx.beginPath();
        ctx.moveTo(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2);

        // Follow smaller numbers until the player (distance 0)
        while (distances[row][col] > 0) {
            let next = null;
            for (const [dCol, dRow] of DIRECTIONS) {
                const d = distances[row + dRow][col + dCol];
                if (d !== -1 && d < distances[row][col]) {
                    next = [col + dCol, row + dRow];
                    break;
                }
            }
            if (next === null) break;
            [col, row] = next;
            ctx.lineTo(col * TILE + TILE / 2, row * TILE + TILE / 2);
        }
        ctx.stroke();
    }
}