const audio = document.getElementById("audio-musica");
const btnMusica = document.getElementById("btn-musica");
const bloques = document.querySelectorAll(".bloque");

let muteado = false;
let volumenActual = 1; // empieza con 1 barra (20%)
audio.volume = 0.2;

// 🔹 Actualiza las barritas
function actualizarBarras(nivel) {
  bloques.forEach(b => {
    let valor = parseInt(b.dataset.nivel);
    b.classList.toggle("activa", valor <= nivel);
  });
}

// 🔹 Botón redondo mute/unmute
btnMusica.addEventListener("click", () => {
  if (!muteado) {
    audio.volume = 0;
    actualizarBarras(0);
    audio.pause();
    muteado = true;
    btnMusica.classList.add("off");
  } else {
    volumenActual = 1;
    audio.volume = 0.2;
    audio.play();
    actualizarBarras(1);
    muteado = false;
    btnMusica.classList.remove("off");
  }
});

// 🔹 Clic en barritas → cambia volumen
bloques.forEach(b => {
  b.addEventListener("click", () => {
    let nivel = parseInt(b.dataset.nivel);
    volumenActual = nivel;
    audio.volume = nivel * 0.2; // 5 niveles → 20% cada uno
    actualizarBarras(nivel);
    muteado = false;
  });
});

// Inicializa con 1 barrita encendida
actualizarBarras(1);