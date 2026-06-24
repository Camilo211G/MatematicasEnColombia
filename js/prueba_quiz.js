const personajes = [
  "../img/Personajes/Shakira.png",
  "../img/Personajes/Betty.png",
  "../img/Personajes/Pibe.png",
  "../img/Personajes/WestcolNew.png",
  "../img/Personajes/Diomedes.png",
  "../img/Personajes/Fernando.png",
  "../img/Personajes/Gabriel.png",
  "../img/Personajes/Juanes.png",
  "../img/Personajes/KarolG.png",
  "../img/Personajes/Luis.png"
];

const fondos = [
  "url('../img/Fondos/Cartagena de Indias.png')",
  "url('../img/Fondos/Catedral de Sal de Zipaquira.png')",
  "url('../img/Fondos/Desierto de la Tatacoa.png')",
  "url('../img/Fondos/Montaña de Monserrate.png')",
  "url('../img/Fondos/Valle del Cocora.png')"
];

let preguntas = [];
let preguntasJuego = [];
let rondaActual = 0;
let puntaje = 0;
let intervalo; // variable global para controlar el temporizador
const tiempoSpan = document.getElementById("tiempo");
const barra = document.getElementById("barra");
const overlay = document.getElementById("overlay");

// 🔹 Cargar preguntas desde el archivo JSON
fetch("../data/preguntas.json")  // 🔸 ajusta la ruta si es necesario data\preguntas.json
  .then(response => response.json())
  .then(data => {
    preguntas = data;
    preguntasJuego = [...preguntas].sort(() => Math.random() - 0.5).slice(0, 5);
    mostrarPregunta(); // inicia el juego
  })
  .catch(error => {
    console.error("Error al cargar las preguntas:", error);
    alert("No se pudieron cargar las preguntas.");
  });

// Preguntas aleatorias sin repetir
/*preguntasJuego = [...preguntas].sort(() => Math.random() - 0.5).slice(0, 5);*/

function iniciarTemporizador(duracion) {
  clearInterval(intervalo); // limpiar si ya había un temporizador activo
  let segundos = duracion;
  let ancho = 100;

  tiempoSpan.textContent = segundos;
  barra.style.width = "100%";
  barra.style.backgroundColor = "yellow";

  intervalo = setInterval(() => {
    segundos--;
    tiempoSpan.textContent = segundos;
    ancho = (segundos / duracion) * 100;
    barra.style.width = ancho + "%";

    // Colores de la bandera de Colombia
    if (segundos > duracion * 0.6) {
      barra.style.backgroundColor = "yellow";
    } else if (segundos > duracion * 0.3) {
      barra.style.backgroundColor = "blue";
    } else {
      barra.style.backgroundColor = "red";
    }

    if (segundos <= 0) {
      clearInterval(intervalo);
      tiempoSpan.textContent = "¡Tiempo!";

      // Pasar automáticamente a la siguiente pregunta
      rondaActual++;
      mostrarPregunta();
    }
  }, 1000);
}

function mostrarPregunta() {
  if (rondaActual >= 5) {
    mostrarResultado();
    return;
  }

  // Reiniciar temporizador (10 segundos por defecto)
  iniciarTemporizador(10);

  // Fondo
  document.body.style.backgroundImage = fondos[rondaActual];

  // Seleccionar personaje aleatorio
  let personaje = personajes[Math.floor(Math.random() * personajes.length)];

  let contPrincipal = document.querySelector(".contenido-principal");
  let divPersonaje = contPrincipal.querySelector(".personaje-dinamico");
  if (!divPersonaje) {
    divPersonaje = document.createElement("div");
    divPersonaje.className = "personaje-dinamico";
    contPrincipal.prepend(divPersonaje);
  }

  divPersonaje.innerHTML = `<img class="personajeArt" src="${personaje}" alt="${personaje}">`;

  // Pregunta
  let pregunta = preguntasJuego[rondaActual];
  document.getElementById("pregunta").textContent = pregunta.texto;

  // Opciones
  let opcionesDiv = document.querySelector(".opciones-contenedor");
  opcionesDiv.innerHTML = "";

  pregunta.opciones.forEach((opcion, i) => {
    let btn = document.createElement("button");
    btn.className = "opcion";
    btn.textContent = opcion;

    btn.onclick = () => {
  clearInterval(intervalo); // detener el temporizador al responder
  Array.from(opcionesDiv.children).forEach(b => b.disabled = true);

  if (i === pregunta.correcta) {
    btn.style.backgroundImage = "url('../img/Botones/Correcto.png')"; 
    puntaje += 30;
    let puntosRonda=30;
    // Esperar 3 segundos antes de mostrar el popup de excelente
    setTimeout(() => {
       overlay.style.display = "block"; // 🌑 Mostrar fondo oscuro
      let popup = document.querySelector(".popup-excelente");
      popup.style.display = "flex";

      document.querySelector(".popup-excelente #puntaje1").textContent = `+${puntosRonda}`;

      // Configurar botón continuar
      let continuar = popup.querySelector("#continuar-btn");
      continuar.onclick = () => {
        popup.style.display = "none";
        overlay.style.display = "none"; // 🌟 Ocultar overlay
        rondaActual++;
        mostrarPregunta();
      };
    }, 1000); // 3000 ms = 3 segundos

  } else {
    let puntosRonda=0;
    btn.style.backgroundImage = "url('../img/Botones/Incorrecto.png')";
    // También marcar la correcta
    Array.from(opcionesDiv.children)[pregunta.correcta].style.backgroundImage = "url('../img/Botones/Correcto.png')";

    // Esperar 3 segundos antes de mostrar el popup de fallaste
    setTimeout(() => {
      overlay.style.display = "block"; // 🌑 Mostrar fondo oscuro
      let popup = document.querySelector(".popup-fallaste");
      popup.style.display = "flex";
      document.querySelector(".popup-fallaste #puntaje2").textContent = `+${puntosRonda}`;

      // Configurar botón continuar
      let continuar = popup.querySelector("#continuar-btn-fallaste");
      continuar.onclick = () => {
        popup.style.display = "none";
        overlay.style.display = "none"; // 🌟 Ocultar overlay
        rondaActual++;
        mostrarPregunta();
      }
    }, 1000); // 3000 ms = 3 segundos
  }
};
    opcionesDiv.appendChild(btn);
  });

  document.querySelector(".rondas .texto-ronda").textContent = `RONDA ${rondaActual + 1}`;
}

function mostrarResultado() {
  clearInterval(intervalo);

  // Guardar el puntaje en localStorage
  localStorage.setItem("puntajeFinal", puntaje);

  // Redirigir a la página final
  window.location.href = "final.html"; // ajusta la ruta si está en otra carpeta
}
