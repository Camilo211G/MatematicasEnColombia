// Opciones
var btnOpciones = document.getElementById('btn-opciones');  
var popupOpciones = document.getElementById('popup-opciones'); 
var cerrarPopup = document.getElementById('cerrar-popup'); 

// Créditos
var btnCreditos = document.getElementById('btn-creditos');  
var popupCreditos = document.getElementById('popup-creditos'); 

// Mostrar popup con animación de entrada
btnOpciones.onclick = function() { 
    popupOpciones.classList.remove('cerrando'); // por si quedó con esta clase
    popupOpciones.classList.add('visible'); 
}; 

// Mostrar popup créditos con animación de entrada
btnCreditos.onclick = function() { 
    popupCreditos.classList.remove('cerrando'); // por si quedó con esta clase
    popupCreditos.classList.add('visible'); 
}

// Función para cerrar popup créditos con animación
function cerrarCreditosConAnimacion() {
    popupCreditos.classList.add('cerrando');
    popupCreditos.classList.remove('visible');

    // Cuando termine la animación de salida, ocultar completamente
    popupCreditos.addEventListener('animationend', function handler() {
        popupCreditos.classList.remove('cerrando');
        popupCreditos.removeEventListener('animationend', handler);
    });
}

// Botón de cerrar créditos
document.getElementById('cerrar-popup-creditos').onclick = function() { 
    cerrarCreditosConAnimacion();
};

window.onclick = function(event) {
    if (event.target == popupCreditos) {
        cerrarCreditosConAnimacion();
    }
}

// Función para cerrar popup con animación
function cerrarConAnimacion() {
    popupOpciones.classList.add('cerrando');
    popupOpciones.classList.remove('visible'); 
    
    // Cuando termine la animación de salida, ocultar completamente
    popupOpciones.addEventListener('animationend', function handler() {
        popupOpciones.classList.remove('cerrando');
        popupOpciones.removeEventListener('animationend', handler);
    });
}


// Botón de cerrar
cerrarPopup.onclick = function() { 
    cerrarConAnimacion();
}; 

// Cerrar si el usuario hace clic fuera del contenido
window.onclick = function(event) {
    if (event.target == popupOpciones) {
        cerrarConAnimacion();
    } 
}; 

// Redirección al iniciar juego
document.getElementById('btn-iniciar-juego').onclick = function() { 
    window.location.href = 'views/carga.php'; 
};
