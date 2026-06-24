// Crear un solo canvas detrás del contenido
const confettiCanvas = document.createElement('canvas');
confettiCanvas.classList.add('confetti-canvas');
document.body.appendChild(confettiCanvas);

// Inicializar confetti en ese canvas
const confettiInstance = confetti.create(confettiCanvas, { resize: true, useWorker: true });

// --- CONFIGURACIÓN 1 (estrellas) ---
const durationStars = 15 * 1000;
const animationEndStars = Date.now() + durationStars;

const defaultsStars = {
  spread: 360,
  ticks: 70,
  gravity: 0,
  decay: 0.99,
  startVelocity: 10,
  shapes: ["star"],
  colors: ["#FFE400", "#FFBD00", "#E89400", "#FFCA6C", "#FDFFB8"],
};

function shootStars() {
  confettiInstance({
    ...defaultsStars,
    particleCount: 40,
    scalar: 1.2,
    shapes: ["star"],
  });

  confettiInstance({
    ...defaultsStars,
    particleCount: 10,
    scalar: 0.75,
    shapes: ["circle"],
  });
}

const intervalStars = setInterval(() => {
  const timeLeft = animationEndStars - Date.now();
  if (timeLeft <= 0) return clearInterval(intervalStars);
  shootStars();
}, 300);

// --- CONFIGURACIÓN 2 (chorros laterales) ---
const duration = 15 * 1000;
const animationEnd = Date.now() + duration;
const defaultsStream = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}

const interval = setInterval(() => {
  const timeLeft = animationEnd - Date.now();
  if (timeLeft <= 0) return clearInterval(interval);

  const particleCount = 50 * (timeLeft / duration);

  confettiInstance({
    ...defaultsStream,
    particleCount,
    origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
  });

  confettiInstance({
    ...defaultsStream,
    particleCount,
    origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
  });
}, 250);