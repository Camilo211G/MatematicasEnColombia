// Recuperar puntaje desde localStorage
const puntaje = localStorage.getItem("puntajeFinal");

// Lista de imágenes de personajes (debe coincidir con el orden en personajes.html)
const imagenes = [
    "../img/Jugadores/Hipopotamo.png",
    "../img/Jugadores/Delfin.png",
    "../img/Jugadores/RanaUribe.png",
    "../img/Jugadores/Guacamaya.png",
    "../img/Jugadores/OsoTombo.png",
    "../img/Jugadores/Ramses.png"
];

let propio = localStorage.getItem('personajeElegido');
let rival = localStorage.getItem('personajeRival');

propio = propio !== null ? parseInt(propio) : 0;
rival = rival !== null ? parseInt(rival) : 1;

if (isNaN(propio) || propio < 0 || propio >= imagenes.length) propio = 0;
if (isNaN(rival) || rival < 0 || rival >= imagenes.length) rival = 1;

document.getElementById('escenario_contenedor').innerHTML = `
    <img class="personaje_rival" src="${imagenes[rival]}" alt="Personaje rival">
    <img class="personaje_propio" src="${imagenes[propio]}" alt="Tu personaje">
`;

// Mostrarlo en los dos elementos
document.getElementById("puntaje-final").textContent = puntaje ? puntaje : 0;
document.getElementById("puntaje-final2").textContent = puntaje ? puntaje : 0;

// Botón continuar
const btnContinuar = document.getElementById("btn_continuar");
btnContinuar.addEventListener("click", () => {
// Si quieres reiniciar el juego:
localStorage.removeItem("puntajeFinal");
window.location.href = "../index.html"; // cambia por tu archivo inicial
});