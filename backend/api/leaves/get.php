<?php
require "../../config/db.php";
header("Content-Type: application/json");

$stmt = $pdo->query("SELECT * FROM leaves");
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

$result = array();
foreach ($rows as $row) {
    $result[] = array(
        "id" => $row["id"],
        "employeeId" => $row["employee_id"],
        "employeeName" => $row["employee_name"],
        "type" => $row["type"],
        "from" => $row["from_date"],
        "to" => $row["to_date"],
        "days" => $row["days"],
        "status" => $row["status"],
        "reason" => $row["reason"]
    );
}

echo json_encode($result);
