// Entry point: game loop - calls update and draw of all parts
import { canvas, ctx } from "./canvas.js";
import { camera, updateCamera } from "./camera.js";
import { player, updatePlayer, drawPlayer } from "./player.js";
import { updateBullets, drawBullets } from "./bullets.js";
import { drawMap } from "./map.js";
import { drawTimer } from "./timer.js";
import { updateEnemies, drawEnemies } from "./enemies.js";

function update() {
    updatePlayer();
    updateEnemies()
    updateBullets();
    updateCamera();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(-camera.x, -camera.y); // from here: world coordinates

    drawMap(ctx);
    drawBullets(ctx);
    drawPlayer(ctx);
    drawEnemies(ctx)

    ctx.restore(); // from here: screen coordinates again
    drawTimer(ctx)

    // HUD (does not move with the map) - for later: HP, timer, score
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("x: " + Math.round(player.x) + "  y: " + Math.round(player.y), 10, 20);
}

function gameLoop() {
    update();
    draw();

    requestAnimationFrame(gameLoop);
}

gameLoop();
