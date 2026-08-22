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
if (isset($_POST["phone"])) {
    $fields[] = "phone = ?";
    $values[] = $_POST["phone"];
}
if (isset($_POST["jobTitle"])) {
    $fields[] = "job_title = ?";
    $values[] = $_POST["jobTitle"];
}
if (isset($_POST["password"])) {
    // changing the password needs the current password checked against
    // the real hash in the database first -- the frontend can't do this
    // check itself anymore since it never gets to see the password hash.
    $checkStmt = $pdo->prepare("SELECT password FROM users WHERE id = ?");
    $checkStmt->execute(array($id));
    $existing = $checkStmt->fetch(PDO::FETCH_ASSOC);

    if (!$existing || !isset($_POST["currentPassword"]) || !password_verify($_POST["currentPassword"], $existing["password"])) {
        echo json_encode(array("success" => false, "message" => "Current password is incorrect."));
        exit;
    }

    $fields[] = "password = ?";
    $values[] = password_hash($_POST["password"], PASSWORD_DEFAULT);
}

if (count($fields) === 0) {
    echo json_encode(array("success" => true)); // nothing to change
    exit;
}

$values[] = $id;
$sql = "UPDATE users SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
