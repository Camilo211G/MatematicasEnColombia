// Lista de imágenes de personajes (debe coincidir con el orden en personajes.html)
const imagenes = [
    "../img/Jugadores/Hipopotamo.png",
    "../img/Jugadores/Delfin.png",
    "../img/Jugadores/Rana.png",
    "../img/Jugadores/Guacamaya.png",
    "../img/Jugadores/Oso.png",
    "../img/Jugadores/Ramses.png"
];

let propio = localStorage.getItem('personajeElegido');

propio = propio !== null ? parseInt(propio) : 0;

if (isNaN(propio) || propio < 0 || propio >= imagenes.length) propio = 0;

document.getElementById('Imagen_jugador').innerHTML =  `<img class="jugador_perfil" src="${imagenes[propio]}" alt="Tu personaje">`;
