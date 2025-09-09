<?php
include '../db/config.php';

header('Content-Type: application/json');

// errors tonen
error_reporting(E_ALL);
ini_set('display_errors', 1);

$data = json_decode(file_get_contents("php://input"), true);

// check data
if (!$data) {
    echo json_encode(["status" => "error", "message" => "Geen data ontvangen"]);
    exit;
}

// info ophalen
$titel = $data['titel'] ?? null;
$auteur = $data['auteur'] ?? null;
$genre = $data['genre'] ?? null;
$plek = $data['plek'] ?? null;

if (!$titel || !$auteur) {
    echo json_encode(["status" => "error", "message" => "Titel en auteur zijn verplicht"]);
    exit;
}

$sql = "INSERT INTO boeken (titel, auteur, genre, plek) VALUES (?, ?, ?, ?)";
$stmt = $conn->prepare($sql);

if (!$stmt) {
    echo json_encode(["status" => "error", "message" => $conn->error]);
    exit;
}

$stmt->bind_param("ssss", $titel, $auteur, $genre, $plek);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Boek toegevoegd!"]);
} else {
    echo json_encode(["status" => "error", "message" => $stmt->error]);
}

$stmt->close();
$conn->close();
