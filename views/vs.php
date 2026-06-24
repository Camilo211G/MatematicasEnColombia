<?php
include '../php/repository.php'; 

$propio = isset($_GET['propio']) ? intval($_GET['propio']) : 0;
$rival = isset($_GET['rival']) ? intval($_GET['rival']) : 0;

?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Versus</title>
    <link rel="stylesheet" href="../css/versus.css">
</head>
<body>
    <div class="vs-contenedor">
        <div class="vs-personaje" id="vs-propio">
            <img src="
            <?php echo getPersonajes($propio); ?>" alt="Tu personaje" style="width:100%;height:100%;">
        </div>
        <img src="../img/Escenarios/VS.png" alt="VS" class="vs-logo" id="vs-logo_n">
        <div class="vs-personaje" id="vs-rival">
            <img src="<?php echo getPersonajes($rival); ?>" alt="Personaje rival" style="width:100%;height:100%;">
        </div>
    </div>

    <script>
    // Redirige al quiz después de 3 segundos
    setTimeout(function () {
        window.location.href = 'quiz.html';
    }, 3000);
    </script>
</body>
</html>


