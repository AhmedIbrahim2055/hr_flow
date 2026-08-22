<?php
require "../../config/db.php";
header("Content-Type: application/json");

$name = $_POST["name"];
$email = $_POST["email"];
$phone = $_POST["phone"];
$department = $_POST["department"];
$position = $_POST["position"];
$salary = $_POST["salary"];
$joinDate = $_POST["joinDate"];
$status = $_POST["status"];

$stmt = $pdo->prepare(
    "INSERT INTO employees (name, email, phone, department, position, salary, join_date, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
);
$stmt->execute(array($name, $email, $phone, $department, $position, $salary, $joinDate, $status));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "name" => $name,
    "email" => $email,
    "phone" => $phone,
    "department" => $department,
    "position" => $position,
    "salary" => $salary,
    "joinDate" => $joinDate,
    "status" => $status
));
