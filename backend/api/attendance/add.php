<?php
require "../../config/db.php";
header("Content-Type: application/json");

$employeeId = $_POST["employeeId"];
$employeeName = $_POST["employeeName"];
$date = $_POST["date"];
$checkIn = $_POST["checkIn"];
$checkOut = $_POST["checkOut"];
$status = $_POST["status"];

$stmt = $pdo->prepare(
    "INSERT INTO attendance (employee_id, employee_name, date, check_in, check_out, status)
    VALUES (?, ?, ?, ?, ?, ?)"
);
$stmt->execute(array($employeeId, $employeeName, $date, $checkIn, $checkOut, $status));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "employeeId" => $employeeId,
    "employeeName" => $employeeName,
    "date" => $date,
    "checkIn" => $checkIn,
    "checkOut" => $checkOut,
    "status" => $status
));
