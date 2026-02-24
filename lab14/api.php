<?php
// Файл для хранения задач (имитация БД)
$dataFile = 'data.json';

// Инициализация, если файла нет
if (!file_exists($dataFile)) {
    file_put_contents($dataFile, json_encode([]));
}

// Получаем входные данные (JSON от fetch)
$input = json_decode(file_get_contents('php://input'), true);

// Читаем текущие задачи
$tasks = json_decode(file_get_contents($dataFile), true);

// Действие по умолчанию
$response = ['status' => 'error', 'message' => 'Unknown action'];

if ($input['action'] === 'add') {
    // Добавление задачи
    $newTask = [
        'id' => time() . rand(10, 99),   // простой уникальный id
        'text' => htmlspecialchars($input['text'])
    ];
    $tasks[] = $newTask;
    file_put_contents($dataFile, json_encode($tasks, JSON_PRETTY_PRINT));
    $response = ['status' => 'success', 'tasks' => $tasks];
}
elseif ($input['action'] === 'delete') {
    // Удаление задачи по id
    $id = $input['id'];
    $tasks = array_filter($tasks, function ($task) use ($id) {
        return $task['id'] != $id;
    });
    $tasks = array_values($tasks); // переиндексация
    file_put_contents($dataFile, json_encode($tasks, JSON_PRETTY_PRINT));
    $response = ['status' => 'success', 'tasks' => $tasks];
}
elseif ($input['action'] === 'list') {
    // Просто вернуть список
    $response = ['status' => 'success', 'tasks' => $tasks];
}

// Отправляем ответ в JSON
header('Content-Type: application/json');
echo json_encode($response);
?>