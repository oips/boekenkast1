<?php
$servername = "localhost";
$username = "root";  // standaard XAMPP user
$password = "";      // standaard geen wachtwoord
$dbname = "boekenkast"; // jouw database naam

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
