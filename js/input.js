import { canvas } from "./canvas.js";

// Keys that are pressed right now, e.g. keys["w"] === true
export const keys = {};

document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});

// Mouse (position on the screen)
// clicked = true for one frame after a click, bullets.js sets it back to false
export const mouse = {
    x: 0,
    y: 0,
    clicked: false
};

canvas.addEventListener("mousemove", function(event) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
});

canvas.addEventListener("mousedown", function() {
    mouse.clicked = true;
});
