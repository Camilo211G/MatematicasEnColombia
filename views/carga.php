<?php 
include '../php/repository.php';
// Borra las cookies
setcookie("id_jugador", "", time() - 3600, "/");
setcookie("id_enemigo", "", time() - 3600, "/");
setcookie("perso_enemigo", "", time() - 3600, "/");
setcookie("personaje", "", time() - 3600, "/");
setcookie("id_partida", "", time() - 3600, "/");


truncateTables(); 
?>
<!DOCTYPE html>
<html lang="es">
<head>

    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Juego - Quiz</title>
    <link rel="stylesheet" href="../css/carga.css">
    <script>
        setTimeout(function() {
            window.location.href = "./personajes.php";
        }, 4200); // 4.2 segundos de carga
    </script>
</head>
<body>

    <div class="carga-contenedor">
        <div class="carga-mensaje">¡Bienvenido al juego!</div>
        <div class="carga-sub">Preparando tu aventura...</div>
        <div class="carga-loader">
            <script src="https://unpkg.com/@lottiefiles/dotlottie-wc@0.8.1/dist/dotlottie-wc.js" type="module"></script>
            <dotlottie-wc
                src="https://lottie.host/efe72717-d75d-4e90-a89e-73e97af33725/Ic4mCuRUka.lottie"
                style="width: 270px;height: 250px"
                autoplay
                loop
            ></dotlottie-wc>
        </div>
        <div class="carga-sub">Cargando...</div>
    </div>

</body>
</html>