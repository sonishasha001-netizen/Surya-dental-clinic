<?php
/**
 * Database Connection Helper (PDO MySQL)
 *
 * Reads credentials from environment variables first (DB_HOST, DB_PORT,
 * DB_NAME, DB_USER, DB_PASS), falling back to `config/config.local.php`.
 */

declare(strict_types=1);

function get_db_connection(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $localConfig = [];
    $localFile = __DIR__ . '/config.local.php';
    if (is_file($localFile)) {
        $loaded = require $localFile;
        if (is_array($loaded)) {
            $localConfig = $loaded;
        }
    }

    $host = getenv('DB_HOST') ?: ($localConfig['db_host'] ?? '');
    $port = getenv('DB_PORT') ?: ($localConfig['db_port'] ?? '3306');
    $name = getenv('DB_NAME') ?: ($localConfig['db_name'] ?? '');
    $user = getenv('DB_USER') ?: ($localConfig['db_user'] ?? '');
    $pass = getenv('DB_PASS') !== false ? (string) getenv('DB_PASS') : (string) ($localConfig['db_pass'] ?? '');
    $charset = $localConfig['db_charset'] ?? 'utf8mb4';

    if ($host === '' || $name === '' || $user === '') {
        throw new RuntimeException(
            'Database configuration is incomplete. Set DB_HOST, DB_NAME, DB_USER, DB_PASS or create config/config.local.php.'
        );
    }

    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=%s', $host, $port, $name, $charset);

    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    return $pdo;
}
