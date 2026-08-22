<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query(
    "SELECT id, employee_id AS employeeId, employee_name AS employeeName,
            date, check_in AS checkIn, check_out AS checkOut, status
     FROM attendance"
);
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($rows);
