<?php
require "../../config/db.php";
header("Content-Type: application/json");

$name = $_POST["name"];
$manager = $_POST["manager"];
$budget = $_POST["budget"];
$description = $_POST["description"];

$stmt = $pdo->prepare(
    "INSERT INTO departments (name, manager, budget, description)
    VALUES (?, ?, ?, ?)"
);
$stmt->execute(array($name, $manager, $budget, $description));
$newId = $pdo->lastInsertId();

echo json_encode(array(
    "id" => $newId,
    "name" => $name,
    "manager" => $manager,
    "budget" => $budget,
    "description" => $description
));
