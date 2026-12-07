<?php
/**
 * Clinic Admin Login
 */

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/helpers.php';

start_secure_session();
send_security_headers();

if (!empty($_SESSION['admin_id'])) {
    header('Location: dashboard.php');
    exit;
}

$dbError = null;
$loginError = '';

try {
    $pdo = get_db_connection();
    $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
    if ($adminCount === 0) {
        header('Location: setup.php');
        exit;
    }
} catch (Throwable $ex) {
    $dbError = 'Database connection unavailable. Please verify MySQL configuration in config/config.local.php.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && $dbError === null) {
    if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $loginError = 'Security verification failed. Please try again.';
    } else {
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');

        if ($username === '' || $password === '') {
            $loginError = 'Please enter both username and password.';
        } else {
            try {
                $stmt = $pdo->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = :u LIMIT 1');
                $stmt->execute([':u' => $username]);
                $admin = $stmt->fetch();

                if ($admin && password_verify($password, $admin['password_hash'])) {
                    session_regenerate_id(true);
                    $_SESSION['admin_id'] = (int) $admin['id'];
                    $_SESSION['admin_username'] = $admin['username'];

                    $upd = $pdo->prepare('UPDATE admin_users SET last_login_at = NOW() WHERE id = :id');
                    $upd->execute([':id' => $admin['id']]);

                    header('Location: dashboard.php');
                    exit;
                }

                $loginError = 'Invalid username or password.';
            } catch (Throwable $ex) {
                $loginError = 'Authentication service error. Please try again.';
            }
        }
    }
}

$basePath = '../';
$activePage = '';
$pageTitle = 'Admin Sign In — SURYA DENTAL CLINIC';
require __DIR__ . '/../includes/header.php';
?>

<section class="section">
  <div class="container admin-auth-wrap">
    <div class="card admin-auth-card">
      <p class="eyebrow">Clinic Administration</p>
      <h1 class="section-title">Admin Sign In</h1>
      <p class="section-lead">Sign in to review and manage genuine website enquiries.</p>

      <?php if ($dbError !== null): ?>
        <div class="alert alert-error" role="alert"><?= e($dbError) ?></div>
      <?php endif; ?>

      <?php if ($loginError !== ''): ?>
        <div class="alert alert-error" role="alert"><?= e($loginError) ?></div>
      <?php endif; ?>

      <form method="post" action="login.php" class="enquiry-form" novalidate>
        <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">

        <div class="form-field">
          <label for="username">Username</label>
          <input type="text" id="username" name="username" required autocomplete="username">
        </div>

        <div class="form-field">
          <label for="password">Password</label>
          <input type="password" id="password" name="password" required autocomplete="current-password">
        </div>

        <button type="submit" class="btn btn-primary btn-full">Sign In</button>
      </form>
    </div>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
