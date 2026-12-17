import { MAP_COLS, MAP_ROWS, TILE, LOOP_CHANCE  } from "./config.js";

// Map 

export const MAP = generateMaze(MAP_COLS, MAP_ROWS);

// Recursive backtracker (DFS with a stack)
function generateMaze(cols, rows){
    // 1. Everything is wall
    const maze = [];
    for (let row = 0; row < rows; row++){
        maze.push(new Array(cols).fill("#"));
    }

    // 2. Start in cell (1,1) - the player also starts there
    maze[1][1] = ".";
    const stack = [[1, 1]];

    while (stack.length > 0){
        // Look at the top of the stack
        const [col, row] = stack[stack.length - 1];

        // Unvisited neighbours 2 cells away (the cell in between is the wall)
        const neighbours = [];
            for (const [dCol, dRow] of [[0, -2], [0, 2], [-2, 0], [2, 0]]) {
                const nCol = col + dCol;
                const nRow = row + dRow;
                if (nCol > 0 && nCol < cols - 1 &&
                    nRow > 0 && nRow < rows - 1 &&
                    maze[nRow][nCol] === "#") {
                    neighbours.push([nCol, nRow]);
            }
        }

        // Dead end go back
        if (neighbours.length === 0){
            stack.pop();
            continue;
        }

        // Random neighbour: breal the wall between and go there
        const [nCol, nRow] = neighbours[Math.floor(Math.random() * neighbours.length)];
        maze[(row + nRow) / 2][(col + nCol) / 2] = ".";
        maze[nRow][nCol] = ".";
        stack.push([nCol, nRow]);
    }

    // Remove some walls - loops, so u can run around zombies
    for(let row = 1; row < rows - 1; row++){
        for(let col = 1; col < cols -1; col++){
            if(maze[row][col] !== "#" || Math.random() > LOOP_CHANCE) continue;

            const horizontal = maze[row][col - 1] === "." && maze[row][col + 1] === ".";
            const vertical   = maze[row - 1][col] === "." && maze[row + 1][col] === ".";
            if(horizontal || vertical){
                maze[row][col] = ".";
            }
        }
    }
    return maze;
}
export function isWallAt(x, y){
    const col = Math.floor(x / TILE);
    const row = Math.floor(y / TILE);

    if (row < 0 || row >= MAP.length || col <= 0 || col >= MAP[row].length){
        return true;
    }
    return MAP[row][col] === "#";
}

export function drawMap(ctx){
     ctx.fillStyle = "grey";

     let x = 0;
     let y = 0;
    
    for(let row = 0; row < MAP.length; row++){
        for(let col = 0; col < MAP[row].length; col++){
            if(MAP[row][col] === '#'){
                ctx.fillRect(x, y, TILE, TILE);
            }
            x += TILE;             
        }
        y += TILE;
        x = 0;
    }
}


