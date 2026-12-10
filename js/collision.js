import { MAP } from "./map.js";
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
    for (const wall of walls) {
        if (collision(obj, wall)) {
            return true;
        }
    }
    return false;
}
