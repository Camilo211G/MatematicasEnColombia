const personajes = document.querySelectorAll('.personaje');
let actual = 0;
let animando = false;

function mostrarPersonaje(idx, direccion = 1) {
    if (animando || idx === actual) return;
    animando = true;

    const anterior = actual;
    const nuevo = idx;

    // Elimina clases previas
    personajes[anterior].classList.remove('slide-in-right', 'slide-in-left', 'slide-out-right', 'slide-out-left');
    personajes[nuevo].classList.remove('slide-in-right', 'slide-in-left', 'slide-out-right', 'slide-out-left');

    // Prepara el personaje nuevo para entrar
    personajes[nuevo].style.display = 'block';
    personajes[nuevo].style.opacity = '1';

    // Aplica animaciones
    if (direccion > 0) {
        personajes[anterior].classList.add('slide-out-left');
        personajes[nuevo].classList.add('slide-in-right');
    } else {
        personajes[anterior].classList.add('slide-out-right');
        personajes[nuevo].classList.add('slide-in-left');
    }

    setTimeout(() => {
        personajes[anterior].style.display = 'none';
        personajes[anterior].classList.remove('slide-out-left', 'slide-out-right');
        personajes[nuevo].classList.remove('slide-in-right', 'slide-in-left');
        actual = nuevo;
        animando = false;
    }, 400); // Duración igual a la transición CSS
}

// Inicializa el primer personaje visible
personajes.forEach((img, i) => {
    img.style.transition = 'none';
    img.style.opacity = (i === actual) ? '1' : '0';
    img.style.display = (i === actual) ? 'block' : 'none';
});

document.getElementById('btn-izq').onclick = function() {
    let nuevo = (actual - 1 + personajes.length) % personajes.length;
    mostrarPersonaje(nuevo, -1);
};
document.getElementById('btn-der').onclick = function() {
    let nuevo = (actual + 1) % personajes.length;
    mostrarPersonaje(nuevo, 1);
};

/*
// Solo actualiza el personaje elegido, no redirige
document.getElementById('btn-elegir').onclick = function() {
    window.actual = actual;
};*/