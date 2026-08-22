<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query(
    "SELECT id, employee_id AS employeeId, employee_name AS employeeName,
            month, basic_salary AS basicSalary, bonus, deductions,
            net_salary AS netSalary, status
     FROM payroll"
);
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($rows);
