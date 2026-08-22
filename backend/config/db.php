<?php
// Database connection settings.
// These match XAMPP's defaults: user "root" with no password.
// If your MySQL is set up differently, just change the values below.

$host = "localhost";
$dbUser = "root";
$dbPassword = "";
$dbName = "hrflow";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$dbName;charset=utf8mb4",
        $dbUser,
        $dbPassword
    );
    // throw real errors instead of failing silently
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    header("Content-Type: application/json");
    echo json_encode(array("error" => "Could not connect to the database: " . $e->getMessage()));
    exit;
}
