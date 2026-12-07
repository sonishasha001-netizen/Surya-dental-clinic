<?php
/**
 * First-Run Admin Account Setup
 * Automatically locks itself once at least one admin user exists in `admin_users`.
 */

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/helpers.php';

start_secure_session();
send_security_headers();

$dbError = null;
$hasAdmin = false;
$formError = '';

try {
    $pdo = get_db_connection();
    $count = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    $hasAdmin = $count > 0;
} catch (Throwable $ex) {
    $dbError = 'Unable to connect to MySQL database. Verify config/config.local.php and import database.sql first.';
}

if ($hasAdmin) {
    header('Location: login.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $dbError === null) {
    if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $formError = 'Security verification failed. Please reload and try again.';
    } else {
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');
        $confirm = (string) ($_POST['confirm_password'] ?? '');

        if (!preg_match('/^[a-zA-Z0-9_.-]{3,40}$/', $username)) {
            $formError = 'Username must be 3–40 characters (letters, numbers, dot, underscore, hyphen).';
        } elseif (strlen($password) < 8) {
            $formError = 'Password must be at least 8 characters long.';
        } elseif ($password !== $confirm) {
            $formError = 'Passwords do not match.';
        } else {
            try {
                // Re-check inside transaction to guarantee single first-run claim
                $pdo->beginTransaction();
                $recheck = (int) $pdo->query('SELECT COUNT(*) FROM admin_users FOR UPDATE')->fetchColumn();
                if ($recheck > 0) {
                    $pdo->rollBack();
                    header('Location: login.php');
                    exit;
                }

                $hash = password_hash($password, PASSWORD_DEFAULT);
                $stmt = $pdo->prepare('INSERT INTO admin_users (username, password_hash) VALUES (:u, :p)');
                $stmt->execute([':u' => $username, ':p' => $hash]);
                $adminId = (int) $pdo->lastInsertId();
                $pdo->commit();

                session_regenerate_id(true);
                $_SESSION['admin_id'] = $adminId;
                $_SESSION['admin_username'] = $username;
                header('Location: dashboard.php');
                exit;
            } catch (Throwable $ex) {
                if ($pdo->inTransaction()) {
                    $pdo->rollBack();
                }
                $formError = 'Could not create administrator account. Please check database permissions.';
            }
        }
    }
}

$basePath = '../';
$activePage = '';
$pageTitle = 'Admin First-Run Setup — SURYA DENTAL CLINIC';
require __DIR__ . '/../includes/header.php';
?>

<section class="section">
  <div class="container admin-auth-wrap">
    <div class="card admin-auth-card">
      <p class="eyebrow">Clinic Administration</p>
      <h1 class="section-title">Initial Admin Setup</h1>
      <p class="section-lead">
        Create the clinic administrator credentials to manage website enquiries. This setup locks automatically once created.
      </p>

      <?php if ($dbError !== null): ?>
        <div class="alert alert-error" role="alert"><?= e($dbError) ?></div>
      <?php endif; ?>

      <?php if ($formError !== ''): ?>
        <div class="alert alert-error" role="alert"><?= e($formError) ?></div>
      <?php endif; ?>

      <?php if ($dbError === null): ?>
        <form method="post" action="setup.php" class="enquiry-form" novalidate>
          <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

          <div class="form-field">
            <label for="username">Administrator Username</label>
            <input type="text" id="username" name="username" required minlength="3" maxlength="40" autocomplete="username" placeholder="e.g. surya_admin">
          </div>

          <div class="form-field">
            <label for="password">Password (minimum 8 characters)</label>
            <input type="password" id="password" name="password" required minlength="8" autocomplete="new-password">
          </div>

          <div class="form-field">
            <label for="confirm_password">Confirm Password</label>
            <input type="password" id="confirm_password" name="confirm_password" required minlength="8" autocomplete="new-password">
          </div>

          <button type="submit" class="btn btn-primary btn-full">Create Admin Account</button>
        </form>
      <?php endif; ?>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
