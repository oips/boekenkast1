<?php
include '../db/config.php';

header('Content-Type: application/json');

$result = $conn->query("SELECT * FROM boeken ORDER BY id DESC");
$boeken = [];

while ($row = $result->fetch_assoc()) {
    $boeken[] = $row;
}

echo json_encode($boeken);

$conn->close();
