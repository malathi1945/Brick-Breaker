const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let paddleWidth = 100;
let paddleHeight = 12;
let paddleX = (canvas.width - paddleWidth) / 2;

let rightPressed = false;
let leftPressed = false;

let x = canvas.width / 2;
let y = canvas.height - 30;
let dx = 3;
let dy = -3;
let ballRadius = 10;

// Brick grid
const brickRowCount = 5;
const brickColumnCount = 8;
const brickWidth = 65;
const brickHeight = 20;
const brickPadding = 10;
const brickOffsetTop = 40;
const brickOffsetLeft = 30;

let score = 0;

// Popup
const popupOverlay = document.getElementById("popupOverlay");
const popupMessage = document.getElementById("popupMessage");
document.getElementById("restartPopupBtn").onclick = () => location.reload();

// Bricks array
let bricks = [];
for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, visible: true };
    }
}

// Controls
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") rightPressed = true;
    if (e.key === "ArrowLeft") leftPressed = true;
});

document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowRight") rightPressed = false;
    if (e.key === "ArrowLeft") leftPressed = false;
});

// Mobile buttons
document.getElementById("leftBtn").addEventListener("mousedown", () => (leftPressed = true));
document.getElementById("rightBtn").addEventListener("mousedown", () => (rightPressed = true));
document.addEventListener("mouseup", () => {
    leftPressed = false;
    rightPressed = false;
});

// DRAW FUNCTIONS
function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#00eaff";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#00eaff";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, canvas.height - paddleHeight - 10, paddleWidth, paddleHeight);
    ctx.fillStyle = "#00eaff";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#00eaff";
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].visible) {
                const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
                const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;

                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;

                ctx.beginPath();
                ctx.rect(brickX, brickY, brickWidth, brickHeight);
                ctx.fillStyle = "#00eaff";
                ctx.shadowBlur = 15;
                ctx.shadowColor = "#00eaff";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

// Collision
function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            let b = bricks[c][r];
            if (b.visible) {
                if (x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
                    dy = -dy;
                    b.visible = false;
                    score++;

                    if (score === brickRowCount * brickColumnCount) {
                        showPopup("🎉 YOU WIN!");
                    }
                }
            }
        }
    }
}

// Popup function
function showPopup(message) {
    popupMessage.innerHTML = message;
    popupOverlay.classList.remove("hidden");
}

// MAIN GAME LOOP
function draw() {
    if (!popupOverlay.classList.contains("hidden")) return; // Stop game when popup is shown

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBricks();
    drawBall();
    drawPaddle();
    collisionDetection();

    x += dx;
    y += dy;

    // Wall collisions
    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) dx = -dx;
    if (y + dy < ballRadius) dy = -dy;

    // Paddle bounce
    if (
        y + dy > canvas.height - ballRadius - 20 &&
        x > paddleX &&
        x < paddleX + paddleWidth
    ) {
        dy = -dy;
    }

    // Lose condition
    if (y + dy > canvas.height - ballRadius) {
        showPopup("💀 GAME OVER");
    }

    // Paddle movement
    if (rightPressed && paddleX < canvas.width - paddleWidth) paddleX += 6;
    if (leftPressed && paddleX > 0) paddleX -= 6;

    requestAnimationFrame(draw);
}

draw();

