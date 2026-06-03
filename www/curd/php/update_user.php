<?php
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['id']) || !isset($data['nick']) || !isset($data['type'])) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Faltan campos requeridos'
    ]);
    exit;
}

$id = (int)$data['id'];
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
    // Verificar si el nick ya existe (excluyendo el usuario actual)
    $checkStmt = $pdo->prepare("SELECT id FROM login WHERE nick = ? AND id != ?");
    $checkStmt->execute([$nick, $id]);
    if ($checkStmt->fetch()) {
        http_response_code(409);
        echo json_encode([
            'success' => false,
            'error' => 'El nick ya existe'
        ]);
        exit;
    }
    
    $stmt = $pdo->prepare("UPDATE login SET nick = ?, type = ? WHERE id = ?");
    $stmt->execute([$nick, $type, $id]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode([
            'success' => true,
            'message' => 'Usuario actualizado exitosamente'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'error' => 'No se encontró el usuario o no hubo cambios'
        ]);
    }
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Error al actualizar usuario: ' . $e->getMessage()
    ]);
}
?>
