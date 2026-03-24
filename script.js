// Typing Effect
const text = "You are not just my sister, you are my best sister, my biggest supporter, and my forever favorite one💖,i dont know whom i lose in my life but you are my diamond,which i dont want to lose,May your life be filled with happiness, success, and endless smiles!";
const messageElement = document.getElementById("message");

let index = 0;

function typeEffect() {
    if (index < text.length) {
        messageElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 40);
    }
}

typeEffect();

// Celebrate Button
document.getElementById("celebrateBtn").addEventListener("click", () => {
    createBalloons();
    startConfetti();
});

// Balloon Animation
function createBalloons() {
    for (let i = 0; i < 15; i++) {
        const balloon = document.createElement("div");
        balloon.className = "balloon";
        balloon.style.left = Math.random() * window.innerWidth + "px";
        balloon.style.background = `hsl(${Math.random()*360}, 100%, 60%)`;
        balloon.style.animationDuration = (4 + Math.random()*3) + "s";
        document.body.appendChild(balloon);

        setTimeout(() => balloon.remove(), 6000);
    }
}

// Confetti Animation
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let pieces = [];

function startConfetti() {
    pieces = [];
    for (let i = 0; i < 200; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 8 + 2,
            speed: Math.random() * 3 + 2,
            color: `hsl(${Math.random()*360},100%,50%)`
        });
    }
    update();
}

function update() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x,p.y,p.size,p.size);
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(update);
}