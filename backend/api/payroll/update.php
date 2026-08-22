<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

$fields = array();
$values = array();

if (isset($_POST["status"])) {
    $fields[] = "status = ?";
    $values[] = $_POST["status"];
}
if (isset($_POST["bonus"])) {
    $fields[] = "bonus = ?";
    $values[] = $_POST["bonus"];
}
if (isset($_POST["deductions"])) {
    $fields[] = "deductions = ?";
    $values[] = $_POST["deductions"];
}
if (isset($_POST["netSalary"])) {
    $fields[] = "net_salary = ?";
    $values[] = $_POST["netSalary"];
}

if (count($fields) === 0) {
    echo json_encode(array("success" => true)); // nothing to change
    exit;
}

$values[] = $id;
$sql = "UPDATE payroll SET " . implode(", ", $fields) . " WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute($values);

echo json_encode(array("success" => true));
