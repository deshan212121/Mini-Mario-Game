const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const startBtn = document.getElementById("startBtn");

let gameRunning = false;

// --- PLAYER ---
let player = {
    x: 50,
    y: 250,
    w: 30,
    h: 30,
    color: "red",
    velX: 0,
    velY: 0,
    speed: 3,
    jumping: false
};

// --- GROUND ---
let ground = {
    x: 0,
    y: 300,
    w: 600,
    h: 50,
    color: "green"
};

// --- KEYS ---
let keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

// --- UPDATE PLAYER ---
function updatePlayer() {

    if (keys["ArrowLeft"]) player.velX = -player.speed;
    else if (keys["ArrowRight"]) player.velX = player.speed;
    else player.velX = 0;

    if (keys[" "] && !player.jumping) {
        player.velY = -10;
        player.jumping = true;
    }

    player.velY += 0.5; // gravity

    player.x += player.velX;
    player.y += player.velY;

    // ground collision
    if (player.y + player.h >= ground.y) {
        player.y = ground.y - player.h;
        player.velY = 0;
        player.jumping = false;
    }
}

// --- DRAW EVERYTHING ---
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ground
    ctx.fillStyle = ground.color;
    ctx.fillRect(ground.x, ground.y, ground.w, ground.h);

    // player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.w, player.h);
}

// --- GAME LOOP ---
function loop() {
    if (!gameRunning) return;
    updatePlayer();
    draw();
    requestAnimationFrame(loop);
}

// --- START BUTTON ---
startBtn.addEventListener("click", function () {
    gameRunning = true;
    loop();
});
