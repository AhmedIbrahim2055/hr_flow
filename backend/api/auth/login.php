<?php
require "../../config/db.php";
header("Content-Type: application/json");

$email = $_POST["email"];
$password = $_POST["password"];

$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute(array($email));
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user["password"])) {
    echo json_encode(array("success" => false));
    exit;
}

// don't send the password hash back to the frontend
unset($user["password"]);

echo json_encode(array(
    "success" => true,
    "user" => array(
        "id" => $user["id"],
        "name" => $user["name"],
        "email" => $user["email"],
        "role" => $user["role"],
        "jobTitle" => $user["job_title"],
        "department" => $user["department"],
        "phone" => $user["phone"],
        "avatarColor" => $user["avatar_color"],
        "employeeId" => $user["employee_id"]
    )
));
