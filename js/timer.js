import { TIME } from "./config.js";

const startTime = performance.now();

export function getRemainingTime() {
    let elapsed = performance.now() - startTime;
    let timeRemaining = TIME - elapsed;

    if(timeRemaining >= 0){
        return timeRemaining;
    }else {
        return 0;
    }
}

export function drawTimer(ctx){
    const time = getRemainingTime(),
    min = Math.floor(time / 1000 / 60),
    sec = Math.floor((time / 1000) % 60);

    ctx.fillStyle = "black";
    ctx.font = "42px Arial";
    ctx.fillText("Time: " + min + ":" + String(sec).padStart(2, "0"), 360, 60);
}

export function getMinute(){
    const elapsed = TIME - getRemainingTime();
    return Math.floor(elapsed / 60000);
}