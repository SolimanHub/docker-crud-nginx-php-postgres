<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

#$host = getenv('POSTGRES_HOST') ?: 'db';
$host = getenv('POSTGRES_HOST') ?: 'db';
$dbname = getenv('POSTGRES_DB') ?: 'appdb';
$user = getenv('POSTGRES_USER') ?: 'appuser';
$password = getenv('POSTGRES_PASSWORD') ?: 'securepass123';

try {
    $pdo = new PDO("pgsql:host=$host;dbname=$dbname", $user, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error de conexión a la base de datos: ' . $e->getMessage()]);
    exit;
}
?>
