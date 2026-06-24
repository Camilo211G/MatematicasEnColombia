<?php
    include 'repository.php';

    //http://localhost/pagina.php?id=5&nombre=Ramses
    if($_GET['option'] == 1)
    {
        //si no existe
        if(!isset($_COOKIE["id_jugador"]))
        {
            SetPlayer($_COOKIE["personaje"]); 
        }
        header("LOCATION: asignar.php?option=2");
    }else if($_GET['option'] == 2)
    {
        //si no existe
        if(!isset($_COOKIE["id_enemigo"]))
        {
            SetEnemy(); 
        }

        createSession();

        header("LOCATION: ../views/vs.php?propio=" . $_COOKIE["personaje"] . "&rival=" . $_COOKIE["perso_enemigo"]);
    }

    //devuelve valor entero
    //echo $_COOKIE["personaje"];
    /*
    if(isset($_COOKIE["id_jugador"]))
    {
        echo $_COOKIE["id_jugador"];
    }else{
        GetIdUser();
        echo $_COOKIE["id_jugador"];
    }
    */
    //devuelve id asiganda a jugador
    //echo $_COOKIE["id_jugador"];


?>