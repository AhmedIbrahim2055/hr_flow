<?php
require "../../config/db.php";
header("Content-Type: application/json");

$title = $_POST["title"];
$department = $_POST["department"];
$type = $_POST["type"];
$location = $_POST["location"];
$status = $_POST["status"];
$applicants = $_POST["applicants"];

// the frontend doesn't send a posted date for new jobs, so set it here
$postedDate = date("Y-m-d");

$stmt = $pdo->prepare(
    "INSERT INTO jobs (title, department, type, location, status, applicants, posted_date)
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);
$stmt->execute(array($title, $department, $type, $location, $status, $applicants, $postedDate));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "title" => $title,
    "department" => $department,
    "type" => $type,
    "location" => $location,
    "status" => $status,
    "applicants" => $applicants,
    "postedDate" => $postedDate
));
