<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

$stmt = $pdo->prepare("DELETE FROM leaves WHERE id = ?");
$stmt->execute(array($id));

echo json_encode(array("success" => true));
