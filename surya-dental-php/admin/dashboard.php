<?php
/**
 * Clinic Admin Enquiry Dashboard
 * Displays and manages genuine patient enquiries saved in MySQL.
 */

declare(strict_types=1);

require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../includes/helpers.php';

start_secure_session();
send_security_headers();

if (empty($_SESSION['admin_id'])) {
    header('Location: login.php');
    exit;
}

$pdo = get_db_connection();
$feedback = '';
$feedbackType = '';

// Handle CSV Export of real enquiries
if (isset($_GET['export']) && $_GET['export'] === 'csv') {
    $rows = $pdo->query('SELECT id, full_name, phone, email, service_interest, preferred_date, message, status, created_at FROM enquiries ORDER BY created_at DESC')->fetchAll();
    header('Content-Type: text/csv; charset=UTF-8');
    header('Content-Disposition: attachment; filename="surya-dental-enquiries-' . date('Y-m-d') . '.csv"');
    $out = fopen('php://output', 'w');
    fputcsv($out, ['ID', 'Name', 'Phone', 'Email', 'Service', 'Preferred Date', 'Message', 'Status', 'Submitted At']);
    foreach ($rows as $row) {
        fputcsv($out, [
            $row['id'],
            $row['full_name'],
            $row['phone'],
            $row['email'],
            $row['service_interest'],
            $row['preferred_date'],
            $row['message'],
            $row['status'],
            $row['created_at'],
        ]);
    }
    fclose($out);
    exit;
}

// Handle POST status update or deletion
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $feedback = 'Security token mismatch. Action aborted.';
        $feedbackType = 'error';
    } else {
        $action = $_POST['action'] ?? '';
        $enquiryId = filter_input(INPUT_POST, 'enquiry_id', FILTER_VALIDATE_INT);

        if ($enquiryId && $action === 'update_status') {
            $newStatus = $_POST['status'] ?? '';
            if (in_array($newStatus, ['new', 'contacted', 'archived'], true)) {
                $stmt = $pdo->prepare('UPDATE enquiries SET status = :status WHERE id = :id');
                $stmt->execute([':status' => $newStatus, ':id' => $enquiryId]);
                $feedback = 'Enquiry #' . $enquiryId . ' updated to "' . $newStatus . '".';
                $feedbackType = 'success';
            }
        } elseif ($enquiryId && $action === 'delete') {
            $stmt = $pdo->prepare('DELETE FROM enquiries WHERE id = :id');
            $stmt->execute([':id' => $enquiryId]);
            $feedback = 'Enquiry #' . $enquiryId . ' removed.';
            $feedbackType = 'success';
        }
    }
}

$statusFilter = $_GET['status'] ?? 'all';
if (!in_array($statusFilter, ['all', 'new', 'contacted', 'archived'], true)) {
    $statusFilter = 'all';
}

$searchQuery = trim((string) ($_GET['q'] ?? ''));

$sql = 'SELECT id, full_name, phone, email, service_interest, preferred_date, message, status, created_at FROM enquiries WHERE 1=1';
$params = [];

if ($statusFilter !== 'all') {
    $sql .= ' AND status = :status';
    $params[':status'] = $statusFilter;
}

if ($searchQuery !== '') {
    $sql .= ' AND (full_name LIKE :q1 OR phone LIKE :q2 OR service_interest LIKE :q3 OR message LIKE :q4)';
    $like = '%' . $searchQuery . '%';
    $params[':q1'] = $like;
    $params[':q2'] = $like;
    $params[':q3'] = $like;
    $params[':q4'] = $like;
}

$sql .= ' ORDER BY created_at DESC LIMIT 200';
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$enquiries = $stmt->fetchAll();

$counts = ['all' => 0, 'new' => 0, 'contacted' => 0, 'archived' => 0];
$countRows = $pdo->query('SELECT status, COUNT(*) AS total FROM enquiries GROUP BY status')->fetchAll();
foreach ($countRows as $cRow) {
    $st = $cRow['status'];
    if (isset($counts[$st])) {
        $counts[$st] = (int) $cRow['total'];
    }
    $counts['all'] += (int) $cRow['total'];
}

$basePath = '../';
$activePage = '';
$pageTitle = 'Enquiries Dashboard — SURYA DENTAL CLINIC';
require __DIR__ . '/../includes/header.php';
?>

<section class="section">
  <div class="container">
    <div class="admin-topbar">
      <div>
        <p class="eyebrow">Signed in as <?= e($_SESSION['admin_username'] ?? 'Admin') ?></p>
        <h1 class="section-title">Website Enquiries</h1>
      </div>
      <div class="admin-topbar-actions">
        <a href="dashboard.php?export=csv" class="btn btn-outline btn-sm">Export CSV</a>
        <a href="logout.php" class="btn btn-outline btn-sm">Sign Out</a>
      </div>
    </div>

    <?php if ($feedback !== ''): ?>
      <div class="alert <?= $feedbackType === 'success' ? 'alert-success' : 'alert-error' ?>" role="status">
        <?= e($feedback) ?>
      </div>
    <?php endif; ?>

    <div class="admin-toolbar">
      <div class="filter-tabs" role="navigation" aria-label="Filter enquiries by status">
        <a href="dashboard.php?status=all" class="filter-tab <?= $statusFilter === 'all' ? 'is-active' : '' ?>">All (<?= (int) $counts['all'] ?>)</a>
        <a href="dashboard.php?status=new" class="filter-tab <?= $statusFilter === 'new' ? 'is-active' : '' ?>">New (<?= (int) $counts['new'] ?>)</a>
        <a href="dashboard.php?status=contacted" class="filter-tab <?= $statusFilter === 'contacted' ? 'is-active' : '' ?>">Contacted (<?= (int) $counts['contacted'] ?>)</a>
        <a href="dashboard.php?status=archived" class="filter-tab <?= $statusFilter === 'archived' ? 'is-active' : '' ?>">Archived (<?= (int) $counts['archived'] ?>)</a>
      </div>

      <form method="get" action="dashboard.php" class="admin-search-form">
        <input type="hidden" name="status" value="<?= e($statusFilter) ?>">
        <input type="search" name="q" value="<?= e($searchQuery) ?>" placeholder="Search name, phone, service..." aria-label="Search enquiries">
        <button type="submit" class="btn btn-primary btn-sm">Filter</button>
      </form>
    </div>

    <?php if (empty($enquiries)): ?>
      <div class="card empty-state">
        <h2>No enquiries found</h2>
        <p>Submitted enquiries from the Contact page will appear here once stored in MySQL.</p>
      </div>
    <?php else: ?>
      <div class="table-wrap card">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient / Caller</th>
              <th>Service &amp; Date</th>
              <th>Message</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <?php foreach ($enquiries as $row): ?>
              <tr>
                <td class="tabular-nums">#<?= (int) $row['id'] ?></td>
                <td>
                  <strong><?= e($row['full_name']) ?></strong><br>
                  <a href="tel:<?= e(preg_replace('/[^0-9+]/', '', $row['phone'])) ?>" class="table-link"><?= e($row['phone']) ?></a>
                  <?php if (!empty($row['email'])): ?>
                    <br><span class="text-muted"><?= e($row['email']) ?></span>
                  <?php endif; ?>
                </td>
                <td>
                  <span><?= e($row['service_interest']) ?></span><br>
                  <span class="text-muted tabular-nums">
                    <?= !empty($row['preferred_date']) ? 'Pref: ' . e($row['preferred_date']) : 'No date set' ?>
                  </span><br>
                  <span class="text-muted tabular-nums">Sent: <?= e($row['created_at']) ?></span>
                </td>
                <td class="table-msg"><?= nl2br(e($row['message'])) ?></td>
                <td>
                  <span class="status-label status-<?= e($row['status']) ?>"><?= e(ucfirst($row['status'])) ?></span>
                </td>
                <td>
                  <div class="table-actions">
                    <form method="post" action="dashboard.php?status=<?= e($statusFilter) ?>" class="inline-form">
                      <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
                      <input type="hidden" name="action" value="update_status">
                      <input type="hidden" name="enquiry_id" value="<?= (int) $row['id'] ?>">
                      <select name="status" aria-label="Update status">
                        <option value="new" <?= $row['status'] === 'new' ? 'selected' : '' ?>>New</option>
                        <option value="contacted" <?= $row['status'] === 'contacted' ? 'selected' : '' ?>>Contacted</option>
                        <option value="archived" <?= $row['status'] === 'archived' ? 'selected' : '' ?>>Archived</option>
                      </select>
                      <button type="submit" class="btn btn-outline btn-xs">Save</button>
                    </form>
                    <form method="post" action="dashboard.php?status=<?= e($statusFilter) ?>" class="inline-form" onsubmit="return confirm('Delete this enquiry permanently?');">
                      <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
                      <input type="hidden" name="action" value="delete">
                      <input type="hidden" name="enquiry_id" value="<?= (int) $row['id'] ?>">
                      <button type="submit" class="btn btn-danger btn-xs">Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    <?php endif; ?>
  </div>
</section>

<?php require __DIR__ . '/../includes/footer.php'; ?>
