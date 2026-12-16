// Canvas and drawing context - used by many files
export const canvas = document.getElementById("game");
export const ctx = canvas.getContext("2d");

export function fillCircle(ctx, x, y, r){
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
}

