<?php
require "../../config/db.php";
header("Content-Type: application/json");

$name = $_POST["name"];
$email = $_POST["email"];
$password = $_POST["password"];
$phone = $_POST["phone"];
$department = $_POST["department"];
$jobTitle = $_POST["jobTitle"];

// email must be unique
$checkStmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$checkStmt->execute(array($email));
if ($checkStmt->fetch()) {
    echo json_encode(array("success" => false, "message" => "This email is already registered."));
    exit;
}

// a new user also becomes a new employee record, same as the old localStorage version did
$today = date("Y-m-d");
$empStmt = $pdo->prepare(
    "INSERT INTO employees (name, email, phone, department, position, salary, join_date, status)
     VALUES (?, ?, ?, ?, ?, 0, ?, 'active')"
);
$empStmt->execute(array($name, $email, $phone, $department, $jobTitle, $today));
$newEmployeeId = $pdo->lastInsertId();

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

$userStmt = $pdo->prepare(
    "INSERT INTO users (name, email, password, role, job_title, department, phone, avatar_color, employee_id)
     VALUES (?, ?, ?, 'employee', ?, ?, ?, '#16a34a', ?)"
);
$userStmt->execute(array($name, $email, $hashedPassword, $jobTitle, $department, $phone, $newEmployeeId));
$newUserId = $pdo->lastInsertId();

echo json_encode(array(
    "success" => true,
    "user" => array(
        "id" => $newUserId,
        "name" => $name,
        "email" => $email,
        "role" => "employee",
        "jobTitle" => $jobTitle,
        "department" => $department,
        "phone" => $phone,
        "avatarColor" => "#16a34a",
        "employeeId" => $newEmployeeId
    )
));
