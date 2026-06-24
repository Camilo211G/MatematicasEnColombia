<?php
$host = "localhost";
$usuario = "root";
$contraseña = "";
$base_datos = "Colombia";

// Crear conexión

//$conn = mysqli_connect($host, $usuario, $contraseña, $base_datos);

// Verificar conexión
/*
if (!$conn) {
    die("Error al conectar: " . mysqli_connect_error());
}

echo "Conexión exitosa";
*/
 
function dataBase() {
    global $host, $usuario, $contraseña, $base_datos;
    $dsn = "mysql:host=$host;dbname=$base_datos;charset=utf8mb4";

    try {
        $pdo = new PDO($dsn, $usuario, $contraseña);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        return $pdo;
    } catch (PDOException $e) {
        die("Error de conexión: " . $e->getMessage());
    }
}

function getPersonajes($id) {
    $pdo = dataBase();

    try {
        $stmt = $pdo->prepare("SELECT path FROM characters WHERE id_character = ?");
        $stmt->execute([$id]);
        $fila = $stmt->fetch(PDO::FETCH_ASSOC);
        return $fila['path'] ?? null;

    } catch (PDOException $e) {
        error_log("Error en getPersonajes: " . $e->getMessage());
        return null;
    } finally {
        // Cerrar la conexión PDO
        $pdo = null;
    }
}

function truncateTables(){
    $pdo = dataBase();
    try {
        $pdo->exec("DELETE FROM sessions");
        $pdo->exec("DELETE FROM player");
    } catch (PDOException $e) {
        error_log("Error en truncateTables: " . $e->getMessage());
    } finally {
        $pdo = null;
    }
}

function SetPlayer($id_jugador){
    $pdo = dataBase();
    try {
        $stmt = $pdo->prepare("INSERT INTO player (id_character, status, score) VALUES (?, 0, 0)");
        $stmt->execute([$id_jugador]);
        $valor = $pdo->lastInsertId();
        setcookie("id_jugador", $valor, time() + (86400 * 7), "/");
    } catch (PDOException $e) {
        error_log("Error en SetPlayer: " . $e->getMessage());
    } finally {
        $pdo = null;
    }
}

function SetEnemy(){
    $pdo = dataBase();
    $id_player = $_COOKIE['id_jugador'];
    try {
        $stmt = $pdo->prepare("SELECT id_player, id_character, status FROM player WHERE id_player != ? AND status != 1");
        $stmt->execute([$id_player]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        $id_enemy = $row['id_player'];
        $id_character_enemy = $row['id_character'];
        setcookie("id_enemigo", $id_enemy, time() + (86400 * 7), "/");
        setcookie("perso_enemigo", $id_character_enemy, time() + (86400 * 7), "/");

        $stmt = $pdo->prepare("UPDATE player SET status = 1 WHERE id_player = ?");
        $stmt->execute([$id_enemy]);

    } catch (PDOException $e) {
        error_log("Error en SetEnemy: " . $e->getMessage());
    } finally {
        $pdo = null;
    }
}

function createSession(){
    $pdo = dataBase();
    try {
        $stmt = $pdo->prepare("INSERT INTO sessions (id_player, id_enemy) VALUES (?, ?)");
        $stmt->execute([$_COOKIE['id_jugador'], $_COOKIE['id_enemigo']]);
    } catch (PDOException $e) {
        error_log("Error en createSession: " . $e->getMessage());
    } finally {
        $pdo = null;
    }
}
?>
