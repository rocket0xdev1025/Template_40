document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("loaded");
});

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.size = random(3, 6);
    this.color = color;
    this.velocityX = random(-5, 5);
    this.velocityY = random(-5, 5);
    this.alpha = 1;
    this.decay = random(0.01, 0.02);
  }

  update() {
    this.x += this.velocityX;
    this.y += this.velocityY;
    this.alpha -= this.decay;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function createFirework(x, y) {
  const colors = [
    "#FF0000",
    "#FFAA00",
    "#FFFF00",
    "#00FF00",
    "#00FFFF",
    "#0000FF",
    "#FF00FF",
  ];
  for (let i = 0; i < 100; i++) {
    // Aumenta o número de partículas por fogo
    const color = colors[Math.floor(Math.random() * colors.length)];
    particles.push(new Particle(x, y, color));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((particle, index) => {
    if (particle.alpha <= 0) {
      particles.splice(index, 1);
    } else {
      particle.update();
      particle.draw();
    }
  });

  requestAnimationFrame(animate);
}

canvas.addEventListener("click", (event) => {
  createFirework(event.clientX, event.clientY);
});

setInterval(() => {
  createFirework(random(0, canvas.width), random(0, canvas.height));
}, 500); // Aumenta a frequência de fogos

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Music Player Script
const playPauseBtn = document.getElementById("playPauseBtn");
const audioPlayer = document.getElementById("audioPlayer");

let isAutoplayTriggered = false;

function playMusic() {
  if (!isAutoplayTriggered) {
    audioPlayer.play();
    playPauseBtn.textContent = "⏸️";
    isAutoplayTriggered = true;
  }
}

document.addEventListener("click", playMusic);

playPauseBtn.addEventListener("click", () => {
  if (audioPlayer.paused) {
    audioPlayer.play();
    playPauseBtn.textContent = "⏸️";
  } else {
    audioPlayer.pause();
    playPauseBtn.textContent = "▶️";
  }
});

// Social Credit Score Script
const socialCreditNotification = document.getElementById(
  "socialCreditNotification"
);
const bannedImage = document.getElementById("bannedImage");
let socialCreditScore = 1000;

setInterval(() => {
  // if (socialCreditScore > 0) {
  //     socialCreditScore -= 10; // Diminui o crédito social
  //     socialCreditNotification.textContent = `Social Credit Score: ${socialCreditScore}`;
  // } else {
  //     socialCreditNotification.textContent = `Social Credit Score: 0 (You're banned!)`;
  //     bannedImage.style.display = 'block'; // Exibe a imagem
  // }
}, 1000); // Diminui a cada 3 segundos
