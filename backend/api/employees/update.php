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
if (isset($_POST["email"])) {
    $fields[] = "email = ?";
    $values[] = $_POST["email"];
}
if (isset($_POST["phone"])) {
    $fields[] = "phone = ?";
    $values[] = $_POST["phone"];
}
if (isset($_POST["department"])) {
    $fields[] = "department = ?";
    $values[] = $_POST["department"];
}
if (isset($_POST["position"])) {
    $fields[] = "position = ?";
    $values[] = $_POST["position"];
}
if (isset($_POST["salary"])) {
    $fields[] = "salary = ?";
    $values[] = $_POST["salary"];
}
if (isset($_POST["joinDate"])) {
    $fields[] = "join_date = ?";
    $values[] = $_POST["joinDate"];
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
$sql = "UPDATE employees SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
