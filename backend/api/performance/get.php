<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query(
    "SELECT id, employee_id AS employeeId, employee_name AS employeeName,
            period, score, reviewer, comments, status
     FROM performance"
);
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($rows);
