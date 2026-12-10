const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// World (the whole map) - bigger than the canvas
const WORLD_WIDTH = 3000;
const WORLD_HEIGHT = 2400;

// Camera (top-left corner of the visible part of the world)
const camera = {
    x: 0,
    y: 0
};

// Walls
const walls = [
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

// Player (position in the world)
const player = {
    x: 380,
    y: 280,
    width: 20,
    height: 10,
    speed: 3
};

// Mouse (position on the screen)
let mouseX = 0;
let mouseY = 0;

canvas.addEventListener("mousemove", function(event) {
    const rect = canvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
});

// Bullets
const bullets = [];

canvas.addEventListener("mousedown", function() {
    // Player center in the world
    const startX = player.x + player.width / 2;
    const startY = player.y + player.height / 2;

    // Mouse position in the world = screen position + camera
    const targetX = mouseX + camera.x;
    const targetY = mouseY + camera.y;

    let dx = targetX - startX;
    let dy = targetY - startY;
    const length = Math.sqrt(dx * dx + dy * dy);

    if (length === 0) return; // mouse exactly on the player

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
});

// Keys
const keys = {};

document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});

// Collision
function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Checks if an object touches any wall
function hitsAnyWall(obj) {
    for (const wall of walls) {
        if (collision(obj, wall)) {
            return true;
        }
    }
    return false;
}

// Update
function update() {
    // 1. Calculate movement
    let moveX = 0;
    let moveY = 0;

    if (keys["w"]) moveY -= player.speed;
    if (keys["s"]) moveY += player.speed;
    if (keys["a"]) moveX -= player.speed;
    if (keys["d"]) moveX += player.speed;

    if (moveX !== 0 && moveY !== 0) {
        moveX *= 0.7071;
        moveY *= 0.7071;
    }

    // 2. Move on X
    const oldX = player.x;
    player.x += moveX;
    if (hitsAnyWall(player)) player.x = oldX;

    // 3. Move on Y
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

    // Bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];

        bullet.x += bullet.velocityX * bullet.speed;
        bullet.y += bullet.velocityY * bullet.speed;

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

    updateCamera();
}

// Camera follows the player
function updateCamera() {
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

// Drawing
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(-camera.x, -camera.y); // from here: world coordinates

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

    // Bullets
    ctx.fillStyle = "black";
    for (const bullet of bullets) {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    }

    // Player
    ctx.fillStyle = "white";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    ctx.restore(); // from here: screen coordinates again

    // HUD (does not move with the map) - for later: HP, timer, score
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("x: " + Math.round(player.x) + "  y: " + Math.round(player.y), 10, 20);
}

// Game loop
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();


/*
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");



// ===== MAP =====
const TILE = 40;

// Map size in tiles - must be ODD numbers (needed by the maze algorithm)
const MAP_COLS = 75;
const MAP_ROWS = 61;

// Random whole number from 0 to max-1
function randomInt(max) {
    return Math.floor(Math.random() * max);
}

// ===== MAZE GENERATION =====
// Result: array of strings, same format as a hand-made map
// # = wall, . = floor, P = player start, C = chest, Z = zombie spawn
function generateMap(cols, rows) {
    // 1. Fill everything with walls
    const grid = [];
    for (let row = 0; row < rows; row++) {
        grid.push(new Array(cols).fill("#"));
    }

    // 2. Recursive backtracker (depth-first search with a stack)
    // Cells with odd coordinates are "rooms", the tiles between them are walls
    const directions = [
        { dc: 0, dr: -2 }, // up
        { dc: 0, dr: 2 },  // down
        { dc: -2, dr: 0 }, // left
        { dc: 2, dr: 0 }   // right
    ];

    const stack = [{ col: 1, row: 1 }];
    grid[1][1] = ".";

    while (stack.length > 0) {
        const current = stack[stack.length - 1];

        // Find neighbors 2 tiles away that are still walls (not visited)
        const neighbors = [];
        for (const dir of directions) {
            const nc = current.col + dir.dc;
            const nr = current.row + dir.dr;
            if (nc > 0 && nc < cols - 1 && nr > 0 && nr < rows - 1 && grid[nr][nc] === "#") {
                neighbors.push({ col: nc, row: nr, dir: dir });
            }
        }

        if (neighbors.length > 0) {
            // Go to a random neighbor and break the wall between
            const next = neighbors[randomInt(neighbors.length)];
            grid[current.row + next.dir.dr / 2][current.col + next.dir.dc / 2] = ".";
            grid[next.row][next.col] = ".";
            stack.push({ col: next.col, row: next.row });
        } else {
            // Dead end: go back
            stack.pop();
        }
    }

    // 3. Remove some walls -> loops, so the player is not trapped in dead ends
    for (let row = 1; row < rows - 1; row++) {
        for (let col = 1; col < cols - 1; col++) {
            if (grid[row][col] !== "#") continue;

            const floorLeftRight = grid[row][col - 1] === "." && grid[row][col + 1] === ".";
            const floorUpDown = grid[row - 1][col] === "." && grid[row + 1][col] === ".";

            if ((floorLeftRight || floorUpDown) && Math.random() < 0.15) {
                grid[row][col] = ".";
            }
        }
    }

    // 4. Some open rooms (more space to fight)
    for (let i = 0; i < 10; i++) {
        const w = 4 + randomInt(4);
        const h = 4 + randomInt(4);
        const startCol = 1 + randomInt(cols - w - 2);
        const startRow = 1 + randomInt(rows - h - 2);

        for (let row = startRow; row < startRow + h; row++) {
            for (let col = startCol; col < startCol + w; col++) {
                grid[row][col] = ".";
            }
        }
    }

    // 5. Place player, chests and zombie spawns
    grid[1][1] = "P";
    placeRandom(grid, "C", 15, 8);  // 15 chests, at least 8 tiles away from the start
    placeRandom(grid, "Z", 20, 15); // 20 spawns, at least 15 tiles away from the start

    // 6. Turn every row (array of chars) into a string
    return grid.map(row => row.join(""));
}

// Puts "char" on random floor tiles, not too close to the player start (1, 1)
function placeRandom(grid, char, count, minDistance) {
    let placed = 0;
    let tries = 0;

    while (placed < count && tries < 10000) {
        tries++;
        const col = randomInt(grid[0].length);
        const row = randomInt(grid.length);

        if (grid[row][col] !== ".") continue;
        if (Math.abs(col - 1) + Math.abs(row - 1) < minDistance) continue;

        grid[row][col] = char;
        placed++;
    }
}

const MAP = generateMap(MAP_COLS, MAP_ROWS);

// World size comes from the map
const WORLD_WIDTH = MAP[0].length * TILE;
const WORLD_HEIGHT = MAP.length * TILE;



// ===== GAME OBJECTS =====
const chests = [];
const spawnPoints = [];

const player = {
    x: 0,
    y: 0,
    width: 20,
    height: 10,
    speed: 3
};

const camera = {
    x: 0,
    y: 0
};

let score = 0;



// ===== LOAD MAP =====
// Goes through every tile once and creates the objects
function loadMap(map) {
    for (let row = 0; row < map.length; row++) {

        // Safety check: all rows must have the same length
        if (map[row].length !== map[0].length) {
            console.error("Map row " + row + " has wrong length: " + map[row].length);
        }

        for (let col = 0; col < map[row].length; col++) {
            const char = map[row][col];
            const x = col * TILE; // tile -> pixel
            const y = row * TILE;

            // Walls don't need objects: collision asks the map directly
            if (char === "C") {
                chests.push({ x: x + 10, y: y + 10, width: 20, height: 20, opened: false });
            }
            else if (char === "Z") {
                spawnPoints.push({ x: x + TILE / 2, y: y + TILE / 2 });
            }
            else if (char === "P") {
                // Player in the center of the tile
                player.x = x + (TILE - player.width) / 2;
                player.y = y + (TILE - player.height) / 2;
            }
        }
    }
}

loadMap(MAP);



// ===== SCREEN SIZE AND ZOOM =====
// How many tiles the player sees (on the shorter side of the screen)
const VIEW_TILES = 6;

let zoom = 1;       // 1 world pixel = zoom screen pixels
let viewWidth = 0;  // visible part of the world, in world pixels
let viewHeight = 0;

function resizeCanvas() {
    // Canvas almost as big as the browser window
    canvas.width = window.innerWidth - 40;
    canvas.height = window.innerHeight - 40;

    // Zoom so that VIEW_TILES tiles fill the shorter side
    const shortSide = Math.min(canvas.width, canvas.height);
    zoom = shortSide / (VIEW_TILES * TILE);

    viewWidth = canvas.width / zoom;
    viewHeight = canvas.height / zoom;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas); // window size changed -> recalculate



// ===== MOUSE =====
// Mouse position on the screen
let mouseX = 0;
let mouseY = 0;

canvas.addEventListener("mousemove", function(event) {
    const rect = canvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
});



// ===== BULLETS =====
const bullets = [];

canvas.addEventListener("mousedown", function() {
    // Player center in the world
    const startX = player.x + player.width / 2;
    const startY = player.y + player.height / 2;

    // Mouse position in the world = screen position + camera
    // Mouse position in the world = screen position / zoom + camera
    const targetX = mouseX / zoom + camera.x;
    const targetY = mouseY / zoom + camera.y;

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
});



// ===== KEYS =====
const keys = {};

document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});



// ===== COLLISION =====
function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Is this tile a wall? Outside the map counts as wall
function isWall(col, row) {
    if (row < 0 || row >= MAP.length || col < 0 || col >= MAP[0].length) return true;
    return MAP[row][col] === "#";
}

// Checks if an object touches any wall
// Only checks the tiles under the object, not all walls of the map
function hitsAnyWall(obj) {
    const left = Math.floor(obj.x / TILE);                      // pixel -> tile
    const right = Math.floor((obj.x + obj.width - 0.01) / TILE);
    const top = Math.floor(obj.y / TILE);
    const bottom = Math.floor((obj.y + obj.height - 0.01) / TILE);

    for (let row = top; row <= bottom; row++) {
        for (let col = left; col <= right; col++) {
            if (isWall(col, row)) return true;
        }
    }
    return false;
}



// ===== UPDATE =====
function update() {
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

    // Limit for player (world borders)
    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.width > WORLD_WIDTH)
        player.x = WORLD_WIDTH - player.width;
    if (player.y + player.height > WORLD_HEIGHT)
        player.y = WORLD_HEIGHT - player.height;

    // Chests: open when the player walks over them
    for (const chest of chests) {
        if (!chest.opened && collision(player, chest)) {
            chest.opened = true;
            score += 200;
        }
    }

    // Bullets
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

    updateCamera();
}



// ===== CAMERA =====
function updateCamera() {
    // Player in the center of the screen
    // viewWidth / viewHeight = how much of the WORLD fits on the screen
    camera.x = player.x + player.width / 2 - viewWidth / 2;
    camera.y = player.y + player.height / 2 - viewHeight / 2;

    // Don't show anything outside the world
    if (camera.x < 0) camera.x = 0;
    if (camera.y < 0) camera.y = 0;
    if (camera.x > WORLD_WIDTH - viewWidth)
        camera.x = WORLD_WIDTH - viewWidth;
    if (camera.y > WORLD_HEIGHT - viewHeight)
        camera.y = WORLD_HEIGHT - viewHeight;
}



// ===== DRAWING =====
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.scale(zoom, zoom);                // 1. make everything bigger
    ctx.translate(-camera.x, -camera.y);  // 2. move to the camera -> world coordinates

    // Only the tiles that are visible on the screen (culling)
    const startCol = Math.max(0, Math.floor(camera.x / TILE));
    const endCol = Math.min(MAP[0].length - 1, Math.floor((camera.x + viewWidth) / TILE));
    const startRow = Math.max(0, Math.floor(camera.y / TILE));
    const endRow = Math.min(MAP.length - 1, Math.floor((camera.y + viewHeight) / TILE));

    // Floor color behind the tiles (hides thin gaps between tiles when zoomed)
    ctx.fillStyle = "#1c6b11";
    ctx.fillRect(camera.x, camera.y, viewWidth, viewHeight);

    for (let row = startRow; row <= endRow; row++) {
        for (let col = startCol; col <= endCol; col++) {
            const x = col * TILE;
            const y = row * TILE;

            if (MAP[row][col] === "#") {
                // Wall
                ctx.fillStyle = "grey";
                ctx.fillRect(x, y, TILE, TILE);
                ctx.strokeStyle = "#555";
                ctx.strokeRect(x, y, TILE, TILE);
            } else {
                // Floor: checkerboard, so you can see the movement
                ctx.fillStyle = (row + col) % 2 === 0 ? "#1c6b11" : "#1f7513";
                ctx.fillRect(x, y, TILE, TILE);
            }
        }
    }

    // Zombie spawn points (debug, until zombies exist)
    ctx.fillStyle = "rgba(200, 0, 0, 0.5)";
    for (const spawn of spawnPoints) {
        ctx.beginPath();
        ctx.arc(spawn.x, spawn.y, 8, 0, Math.PI * 2);
        ctx.fill();
    }

    // Chests
    for (const chest of chests) {
        ctx.fillStyle = chest.opened ? "#5a4020" : "#d4a017";
        ctx.fillRect(chest.x, chest.y, chest.width, chest.height);
    }

    // Bullets
    ctx.fillStyle = "black";
    for (const bullet of bullets) {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
    }

    // Player
    ctx.fillStyle = "white";
    ctx.fillRect(player.x, player.y, player.width, player.height);

    ctx.restore(); // from here: screen coordinates again

    // HUD (does not move with the map)
    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText("Score: " + score, 20, 40);
}



// ===== GAME LOOP =====
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();
*/