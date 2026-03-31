const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const paddleWidth = 10, paddleHeight = 80;
const ballSize = 10;
let leftPaddleY = canvas.height / 2 - paddleHeight / 2;
let rightPaddleY = canvas.height / 2 - paddleHeight / 2;
let ballX = canvas.width / 2 - ballSize / 2;
let ballY = canvas.height / 2 - ballSize / 2;
let ballSpeedX = 7, ballSpeedY = 4; // velocidade =
let leftScore = 0, rightScore = 0;

function drawRect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.fill();
}

function drawText(text, x, y, color) {
    ctx.fillStyle = color;
    ctx.font = '32px Arial';
    ctx.fillText(text, x, y);
}

function resetBall() {
    ballX = canvas.width / 2 - ballSize / 2;
    ballY = canvas.height / 2 - ballSize / 2;
    ballSpeedX = -ballSpeedX;
    ballSpeedY = 4 * (Math.random() > 0.5 ? 1 : -1);
}

function update() {
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    // Movimento contínuo das raquetes
    if (keys['w'] && leftPaddleY > 0) leftPaddleY -= 8;
    if (keys['s'] && leftPaddleY < canvas.height - paddleHeight) leftPaddleY += 8;
    if (keys['ArrowUp'] && rightPaddleY > 0) rightPaddleY -= 8;
    if (keys['ArrowDown'] && rightPaddleY < canvas.height - paddleHeight) rightPaddleY += 8;

    // Top/bottom collision
    if (ballY <= 0 || ballY + ballSize >= canvas.height) {
        ballSpeedY = -ballSpeedY;
    }

    // Left paddle collision
    if (ballX <= paddleWidth && ballY + ballSize > leftPaddleY && ballY < leftPaddleY + paddleHeight) {
        ballSpeedX = -ballSpeedX;
    }

    // Right paddle collision
    if (ballX + ballSize >= canvas.width - paddleWidth && ballY + ballSize > rightPaddleY && ballY < rightPaddleY + paddleHeight) {
        ballSpeedX = -ballSpeedX;
    }

    // Score
    if (ballX < 0) {
        rightScore++;
        resetBall();
    } else if (ballX + ballSize > canvas.width) {
        leftScore++;
        resetBall();
    }
}

function draw() {
    drawRect(0, 0, canvas.width, canvas.height, '#000');
    drawRect(0, leftPaddleY, paddleWidth, paddleHeight, '#fff');
    drawRect(canvas.width - paddleWidth, rightPaddleY, paddleWidth, paddleHeight, '#fff');
    drawCircle(ballX + ballSize / 2, ballY + ballSize / 2, ballSize / 2, '#fff');
    drawText(leftScore, canvas.width / 4, 50, '#fff');
    drawText(rightScore, 3 * canvas.width / 4, 50, '#fff');
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}


// Controle contínuo das teclas
let keys = {};
document.addEventListener('keydown', function(e) {
    keys[e.key] = true;
});
document.addEventListener('keyup', function(e) {
    keys[e.key] = false;
});


// Controle por mouse: raquete esquerda segue o mouse

let draggingLeft = false;
let draggingRight = false;

canvas.addEventListener('mousedown', function(e) {
    const rect = canvas.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    const mouseX = e.clientX - rect.left;
    // Verifica se clicou na raquete esquerda
    if (mouseX >= 0 && mouseX <= paddleWidth && mouseY >= leftPaddleY && mouseY <= leftPaddleY + paddleHeight) {
        draggingLeft = true;
    }
    // Verifica se clicou na raquete direita
    if (mouseX >= canvas.width - paddleWidth && mouseX <= canvas.width && mouseY >= rightPaddleY && mouseY <= rightPaddleY + paddleHeight) {
        draggingRight = true;
    }
});

canvas.addEventListener('mouseup', function(e) {
    draggingLeft = false;
    draggingRight = false;
});

canvas.addEventListener('mouseleave', function(e) {
    draggingLeft = false;
    draggingRight = false;
});

canvas.addEventListener('mousemove', function(e) {
    const rect = canvas.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    if (draggingLeft) {
        leftPaddleY = mouseY - paddleHeight / 2;
        if (leftPaddleY < 0) leftPaddleY = 0;
        if (leftPaddleY > canvas.height - paddleHeight) leftPaddleY = canvas.height - paddleHeight;
    }
    if (draggingRight) {
        rightPaddleY = mouseY - paddleHeight / 2;
        if (rightPaddleY < 0) rightPaddleY = 0;
        if (rightPaddleY > canvas.height - paddleHeight) rightPaddleY = canvas.height - paddleHeight;
    }
});

gameLoop();
