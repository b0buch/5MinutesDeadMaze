import { TILE } from "./config.js";

// Map 

export const MAP = [
    "######################",
    "#..............#.....#",
    "#..######.#..#.#.###.#",
    "#..#.#..#.#..#.#.#.#.#",
    "#..#....#....#.#.#...#",
    "#..#.#..#.#..#.#.#####",
    "#..###..#.####.#.....#",
    "#.......#......#####.#",
    "#.........#..........#",
    "####.................#",
    "#..#..###.#..........#",
    "#..#..#..............#",
    "#..#..#..............#",
    "#.....#..............#",
    "#..####..............#",
    "#....................#",
    "#....................#",
    "#....................#",
    "#....................#",
    "######################"
];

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


