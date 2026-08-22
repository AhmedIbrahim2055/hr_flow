<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

$fields = array();
$values = array();

if (isset($_POST["date"])) {
    $fields[] = "date = ?";
    $values[] = $_POST["date"];
}
if (isset($_POST["checkIn"])) {
    $fields[] = "check_in = ?";
    $values[] = $_POST["checkIn"];
}
if (isset($_POST["checkOut"])) {
    $fields[] = "check_out = ?";
    $values[] = $_POST["checkOut"];
}
if (isset($_POST["status"])) {
    $fields[] = "status = ?";
    $values[] = $_POST["status"];
}

if (count($fields) === 0) {
    echo json_encode(array("success" => true)); // nothing to change
    exit;
}

$values[] = $id;
$sql = "UPDATE attendance SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
