<?php
require "../../config/db.php";
header("Content-Type: application/json");

$id = $_POST["id"];

// the employees row's ON DELETE CASCADE foreign keys take care of
// removing that employee's attendance, leaves, payroll and
// performance rows automatically
$stmt = $pdo->prepare("DELETE FROM employees WHERE id = ?");
$stmt->execute(array($id));

echo json_encode(array("success" => true));
