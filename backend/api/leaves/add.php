<?php
require "../../config/db.php";
header("Content-Type: application/json");

$employeeId = $_POST["employeeId"];
$employeeName = $_POST["employeeName"];
$type = $_POST["type"];
$from = $_POST["from"];
$to = $_POST["to"];
$days = $_POST["days"];
$status = $_POST["status"];
$reason = $_POST["reason"];

$stmt = $pdo->prepare(
    "INSERT INTO leaves (employee_id, employee_name, type, from_date, to_date, days, status, reason)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
);
$stmt->execute(array($employeeId, $employeeName, $type, $from, $to, $days, $status, $reason));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "employeeId" => $employeeId,
    "employeeName" => $employeeName,
    "type" => $type,
    "from" => $from,
    "to" => $to,
    "days" => $days,
    "status" => $status,
    "reason" => $reason
));
