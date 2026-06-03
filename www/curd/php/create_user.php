<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['nick']) || !isset($data['type'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Faltan campos requeridos'
    ]);
    exit;
}

$nick = trim($data['nick']);
$type = (int)$data['type'];

// Validar tipo
if (!in_array($type, [1, 2, 3])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Tipo inválido. Debe ser 1, 2 o 3'
    ]);
    exit;
}

try {
    // Verificar si el nick ya existe
    $checkStmt = $pdo->prepare("SELECT id FROM login WHERE nick = ?");
    $checkStmt->execute([$nick]);
    if ($checkStmt->fetch()) {
        http_response_code(409);
        echo json_encode([
            'success' => false,
            'error' => 'El nick ya existe'
        ]);
        exit;
    }
    
    $stmt = $pdo->prepare("INSERT INTO login (nick, type) VALUES (?, ?)");
    $stmt->execute([$nick, $type]);
    
    echo json_encode([
        'success' => true,
        'message' => 'Usuario creado exitosamente',
        'id' => $pdo->lastInsertId()
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Error al crear usuario: ' . $e->getMessage()
    ]);
}
?>
