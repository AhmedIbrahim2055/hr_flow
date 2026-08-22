<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

$fields = array();
$values = array();

if (isset($_POST["name"])) {
    $fields[] = "name = ?";
    $values[] = $_POST["name"];
}
if (isset($_POST["manager"])) {
    $fields[] = "manager = ?";
    $values[] = $_POST["manager"];
}
if (isset($_POST["budget"])) {
    $fields[] = "budget = ?";
    $values[] = $_POST["budget"];
}
if (isset($_POST["description"])) {
    $fields[] = "description = ?";
    $values[] = $_POST["description"];
}

if (count($fields) === 0) {
    echo json_encode(array("success" => true)); // nothing to change
    exit;
}

$values[] = $id;
$sql = "UPDATE departments SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
