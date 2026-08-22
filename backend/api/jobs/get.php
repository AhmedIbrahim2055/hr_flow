<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query(
    "SELECT id, title, department, type, location, status, applicants, posted_date AS postedDate FROM jobs"
);
$jobs = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($jobs);
