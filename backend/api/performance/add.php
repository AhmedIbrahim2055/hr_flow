<?php
require "../../config/db.php";
header("Content-Type: application/json");

$employeeId = $_POST["employeeId"];
$employeeName = $_POST["employeeName"];
$period = $_POST["period"];
$score = $_POST["score"];
$reviewer = $_POST["reviewer"];
$comments = $_POST["comments"];
$status = $_POST["status"];

$stmt = $pdo->prepare(
    "INSERT INTO performance (employee_id, employee_name, period, score, reviewer, comments, status)
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);
$stmt->execute(array($employeeId, $employeeName, $period, $score, $reviewer, $comments, $status));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "employeeId" => $employeeId,
    "employeeName" => $employeeName,
    "period" => $period,
    "score" => $score,
    "reviewer" => $reviewer,
    "comments" => $comments,
    "status" => $status
));
