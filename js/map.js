import { WORLD_WIDTH, WORLD_HEIGHT } from "./config.js";

// Walls (hand-made for now - will be replaced by the maze generator)
export const walls = [
    // x, y, width, height
    {x: 0, y: 50, width: 530, height: 20},
    {x: 520, y: 50, width: 20, height: 400},

    // inside walls
    {x: 320, y: 430, width: 200, height: 20},
    {x: 540, y: 430, width: 200, height: 20},
    {x: 120, y: 430, width: 200, height: 20},

    // test walls further away (to see the camera moving)
    {x: 1200, y: 300, width: 20, height: 600},
    {x: 1500, y: 900, width: 600, height: 20},
    {x: 2200, y: 1400, width: 20, height: 700},
    {x: 800, y: 1700, width: 900, height: 20}
];

export function drawMap(ctx) {
    // Ground grid (so you can see that the map moves)
    ctx.strokeStyle = "rgba(0, 0, 0, 0.15)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= WORLD_WIDTH; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, WORLD_HEIGHT);
        ctx.stroke();
    }
    for (let y = 0; y <= WORLD_HEIGHT; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WORLD_WIDTH, y);
        ctx.stroke();
    }

    // Walls
    ctx.fillStyle = "grey";
    for (const wall of walls) {
        ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
    }
}
