<?php
require_once 'config.php';

try {
    $stmt = $pdo->query("SELECT id, nick, type FROM login ORDER BY id");
    $users = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'data' => $users
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Error al obtener usuarios: ' . $e->getMessage()
    ]);
}
?>
