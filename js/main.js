// Entry point: game loop - calls update and draw of all parts
import { canvas, ctx } from "./canvas.js";
import { camera, updateCamera, getMouseWorld } from "./camera.js";
import { player, updatePlayer, drawPlayer } from "./player.js";
import { updateBullets, drawBullets, score } from "./bullets.js";
import { drawMap } from "./map.js";
import { drawTimer, getRemainingTime, getMinute } from "./timer.js";
import { updateEnemies, drawEnemies, drawEnemyPaths } from "./enemies.js";
import { updatePathfinding, drawDistances } from "./pathfinding.js";
import { ZOOM } from "./config.js";

// Game state: "playing" | "lost" | "won"
let gameState = "playing";
let debug = false;

// R = restart (only after the game is over)
document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    if (key === "r" && gameState !== "playing") location.reload();
    if (key === "b") debug = !debug;
});

function update() {
    updatePlayer();
    updatePathfinding();
    updateEnemies();
    updateBullets();
    updateCamera();
    const aim = getMouseWorld();
    player.angle = Math.atan2(
        aim.y - (player.y + player.height / 2),
        aim.x - (player.x + player.width / 2)
    );
}

function drawHUD() {
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.textAlign = "left";
    ctx.fillText("HP: " + player.hp, 10, 30);
    ctx.fillText("Score: " + score, 10, 60);
    ctx.fillText("Welle: " + (getMinute() + 1), 10, 90);
}

function drawEndScreen() {
    // Darken the whole screen
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save(); // textAlign/font only for this screen
    ctx.fillStyle = "white";
    ctx.textAlign = "center";

    const title = gameState === "won" ? "DU HAST ÜBERLEBT!" : "GAME OVER";
    ctx.font = "64px Arial";
    ctx.fillText(title, canvas.width / 2, canvas.height / 2 - 20);

    ctx.font = "28px Arial";
    ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 30);
    ctx.fillText("R = neu starten", canvas.width / 2, canvas.height / 2 + 80);
    ctx.restore();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.scale(ZOOM, ZOOM);
    ctx.translate(-camera.x, -camera.y); // from here: world coordinates

    drawMap(ctx);
    if (debug) drawDistances(ctx);
    drawEnemies(ctx);
    if (debug) drawEnemyPaths(ctx);
    drawBullets(ctx);
    drawPlayer(ctx);

    ctx.restore(); // from here: screen coordinates again

    drawTimer(ctx);
    drawHUD();

    if (gameState !== "playing") {
        drawEndScreen();
    }
}

function gameLoop() {
    if (gameState === "playing") {
        update();

        if (player.hp <= 0) {
            gameState = "lost";
        } else if (getRemainingTime() === 0) {
            gameState = "won";
        }
    }

    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();