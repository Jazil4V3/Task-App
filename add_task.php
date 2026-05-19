<?php
include_once "cors.php";
include "auth.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['task']) || empty(trim($data['task']))) {
    echo json_encode(["status" => "error", "message" => "Task cannot be empty"]);
    exit;
}

$task = mysqli_real_escape_string($conn, $data['task']);
$user_id = $user['id'];

$query = "INSERT INTO task (user_id, task) VALUES ($user_id, '$task')";
$result = mysqli_query($conn, $query);

if ($result) {
    echo json_encode(["status" => "success", "message" => "Task added successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to add task: " . mysqli_error($conn)]);
}
?>