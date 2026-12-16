import { TILE, SPAWN_INTERVAL } from "./config.js";
import { player } from "./player.js";
import { collision, hitsAnyWall } from "./collision.js";
import { MAP } from "./map.js";
import { distances, DIRECTIONS } from "./pathfinding.js";

export const enemies = [];

function spawnEnemy(x, y){
    enemies.push({
        x: x,
        y: y,
        width: 24,
        height: 24,
        speed: 1.5
    });
}

spawnEnemy(5 * TILE + 30, 8 * TILE + 30);

let lastSpawnTime = performance.now();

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
        if(Math.sqrt(dx * dx + dy * dy) < 400){
            continue;
        }

        spawnEnemy(x, y); 
        return;
    }
}


export function updateEnemies(){

    if(performance.now() - lastSpawnTime > SPAWN_INTERVAL){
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

export function drawEnemies(ctx){
    ctx.fillStyle = "red";
    for (const enemy of enemies){
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
    }
}