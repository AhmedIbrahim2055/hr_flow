<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query("SELECT id, name, manager, budget, description FROM departments");
$departments = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($departments);
