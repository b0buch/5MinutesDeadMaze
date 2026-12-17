// All game settings in one place

// World (the whole map) - bigger than the canvas
export const TILE = 100;

export const MAP_COLS = 21;
export const MAP_ROWS = 21;
export const LOOP_CHANCE = 0.15; // how many extra walls are removed (loops)

// World size comes from the maze
export const WORLD_WIDTH = MAP_COLS * TILE;
export const WORLD_HEIGHT = MAP_ROWS * TILE;

// Time settings
export const TIME = 300000.0;
export const SPAWN_INTERVAL = 2000.0;
export const MIN_SPAWN_INTERVAL = 400.0;

// diffrent 
export const SPAWN_FACTOR = 0.75;
export const ZOOM = 3.5;
export const SHOOT_COOLDOWN = 300;