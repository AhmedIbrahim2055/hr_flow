<?php
require "../../config/db.php";
header("Content-Type: application/json");

$employeeId = $_POST["employeeId"];
$employeeName = $_POST["employeeName"];
$month = $_POST["month"];
$basicSalary = $_POST["basicSalary"];
$bonus = $_POST["bonus"];
$deductions = $_POST["deductions"];
$netSalary = $_POST["netSalary"];
$status = $_POST["status"];

$stmt = $pdo->prepare(
    "INSERT INTO payroll (employee_id, employee_name, month, basic_salary, bonus, deductions, net_salary, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
);
$stmt->execute(array($employeeId, $employeeName, $month, $basicSalary, $bonus, $deductions, $netSalary, $status));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "employeeId" => $employeeId,
    "employeeName" => $employeeName,
    "month" => $month,
    "basicSalary" => $basicSalary,
    "bonus" => $bonus,
    "deductions" => $deductions,
    "netSalary" => $netSalary,
    "status" => $status
));
