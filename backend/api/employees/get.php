<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query(
    "SELECT id, name, email, phone, department, position, salary, join_date AS joinDate, status
     FROM employees"
);
$employees = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($employees);
