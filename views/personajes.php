<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Juego - Quiz</title>
    <link rel="stylesheet" href="../css/personajes.css">
    <?php include '../php/repository.php'; ?>
</head>
<body>
    <!-- Cronómetro -->
    <div id="cronometro" class="cronometro">
        Tiempo restante: <span id="tiempo">10</span>
    </div>

    <!-- Título -->
    <div class="titulos">
        <img src="../img/Palabras/Escoge.png" alt="Escoge" class="titulo_escoge">
        <img src="../img/Palabras/Un.png" alt="Un" class="titulo_un">
        <img src="../img/Palabras/Personaje.png" alt="Personaje" class="titulo_personaje">
    </div>

    <!-- Contenedor de personajes -->
    <div class="personajes-contenedor">
        <button class="btn_izq" id="btn-izq"></button>
        <div class="personajes-lista" id="personajes-lista">
            <img src="<?php echo getPersonajes(0); ?>" alt="Hipopotamo" class="personaje" id="personaje-1" data-idx="0" data-id="3" style="display:block;">
            <img src="<?php echo getPersonajes(1); ?>" alt="Delfín" class="personaje" id="personaje-2" data-idx="1" data-id="1" style="display:none;">
            <img src="<?php echo getPersonajes(2); ?>" alt="Rana" class="personaje" id="personaje-3" data-idx="2" data-id="4" style="display:none;">
            <img src="<?php echo getPersonajes(3); ?>" alt="Guacamaya" class="personaje" id="personaje-4" data-idx="3" data-id="2" style="display:none;">
            <img src="<?php echo getPersonajes(4); ?>" alt="Oso" class="personaje" id="personaje-5" data-idx="4" data-id="5" style="display:none;">
            <img src="<?php echo getPersonajes(5); ?>" alt="Ramses" class="personaje" id="personaje-6" data-idx="5" data-id="6" style="display:none;">
        </div>
        <button class="btn_der" id="btn-der"></button>
    </div>

    <button class="btn_elegir" id="btn-elegir"></button>

    <!-- Scripts -->
    <script src="../js/cambiar_personaje.js"></script>
    <script src="../js/elegir_personaje.js"></script>
</body>
</html>