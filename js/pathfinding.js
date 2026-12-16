import { TILE } from "./config.js";
import { MAP } from "./map.js";
import { player } from "./player.js";

export let distances = [];

const UPDATE_INTERVAL = 300;
let lastUpdate = -Infinity;

export const DIRECTIONS = [[0, -1], [0, 1], [-1, 0], [1, 0]];

function computeDistances(){
    distances = [];
    for (let row = 0; row < MAP.length; row++){
        distances.push(new Array(MAP[row].length).fill(-1));
    }

    const startCol = Math.floor((player.x + player.width / 2) / TILE);
    const startRow = Math.floor((player.y + player.height / 2) / TILE);
    distances[startRow][startCol] = 0;

    const queue = [[startCol, startRow]];

    while (queue.length > 0){
        const [col, row] = queue.shift();

        for (const [dCol, dRow] of DIRECTIONS){
            const nCol = col + dCol;
            const nRow = row + dRow;

            if(MAP[nRow][nCol] === "#")continue;
            if(distances[nRow][nCol] !== -1) continue;

            distances[nRow][nCol] = distances[row][col] + 1;
            queue.push([nCol, nRow]);
        }
    }
}

export function updatePathfinding(){
    if(performance.now() - lastUpdate > UPDATE_INTERVAL){
        computeDistances();
        lastUpdate = performance.now();
    }
}