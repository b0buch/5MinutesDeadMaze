import { isWallAt, MAP } from "./map.js";
import { TILE } from "./config.js";

// Do two rectangles overlap? (AABB collision)
export function collision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// Checks if an object touches any wall
export function hitsAnyWall(obj) {
    if(isWallAt(obj.x, obj.y) || isWallAt(obj.x + obj.width, obj.y) || isWallAt(obj.x, obj.y + obj.height) || isWallAt(obj.x + obj.width, obj.y + obj.height)){
        return true;
    }else {
        return false;
    }
}