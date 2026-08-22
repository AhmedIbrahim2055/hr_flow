<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

$fields = array();
$values = array();

if (isset($_POST["period"])) {
    $fields[] = "period = ?";
    $values[] = $_POST["period"];
}
if (isset($_POST["score"])) {
    $fields[] = "score = ?";
    $values[] = $_POST["score"];
}
if (isset($_POST["reviewer"])) {
    $fields[] = "reviewer = ?";
    $values[] = $_POST["reviewer"];
}
if (isset($_POST["comments"])) {
    $fields[] = "comments = ?";
    $values[] = $_POST["comments"];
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
$sql = "UPDATE performance SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
