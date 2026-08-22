<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

$fields = array();
$values = array();

if (isset($_POST["title"])) {
    $fields[] = "title = ?";
    $values[] = $_POST["title"];
}
if (isset($_POST["department"])) {
    $fields[] = "department = ?";
    $values[] = $_POST["department"];
}
if (isset($_POST["type"])) {
    $fields[] = "type = ?";
    $values[] = $_POST["type"];
}
if (isset($_POST["location"])) {
    $fields[] = "location = ?";
    $values[] = $_POST["location"];
}
if (isset($_POST["status"])) {
    $fields[] = "status = ?";
    $values[] = $_POST["status"];
}
if (isset($_POST["applicants"])) {
    $fields[] = "applicants = ?";
    $values[] = $_POST["applicants"];
}

if (count($fields) === 0) {
    echo json_encode(array("success" => true)); // nothing to change
    exit;
}

$values[] = $id;
$sql = "UPDATE jobs SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
