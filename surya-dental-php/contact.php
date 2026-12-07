<?php
declare(strict_types=1);

require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/includes/helpers.php';

start_secure_session();
send_security_headers();

$clinic = clinic_info();
$services = verified_services();
$serviceTitles = array_map(static fn (array $s): string => $s['title'], $services);
$serviceTitles[] = 'General Enquiry';

$preselectedService = trim((string) ($_GET['service'] ?? ''));
if (!in_array($preselectedService, $serviceTitles, true)) {
    $preselectedService = $serviceTitles[2]; // Check-ups default
}

$formData = [
    'full_name'        => '',
    'phone'            => '',
    'email'            => '',
    'service_interest' => $preselectedService,
    'preferred_date'   => '',
    'message'          => '',
];

$errors = [];
$submitStatus = ''; // 'success' or 'error'
$submitMessage = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $formData['full_name']        = trim((string) ($_POST['full_name'] ?? ''));
    $formData['phone']            = trim((string) ($_POST['phone'] ?? ''));
    $formData['email']            = trim((string) ($_POST['email'] ?? ''));
    $formData['service_interest'] = trim((string) ($_POST['service_interest'] ?? ''));
    $formData['preferred_date']   = trim((string) ($_POST['preferred_date'] ?? ''));
    $formData['message']          = trim((string) ($_POST['message'] ?? ''));
    $honeypot                     = trim((string) ($_POST['website_url'] ?? ''));

    if ($honeypot !== '') {
        $errors[] = 'Submission rejected.';
    } elseif (!verify_csrf_token($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Security verification expired. Please reload the page and submit again.';
    }

    if (mb_strlen($formData['full_name']) < 2 || mb_strlen($formData['full_name']) > 120) {
        $errors[] = 'Please enter your full name (2 to 120 characters).';
    }

    $digitsOnly = preg_replace('/\D+/', '', $formData['phone']);
    if ($digitsOnly === null || strlen($digitsOnly) < 10 || strlen($digitsOnly) > 15) {
        $errors[] = 'Please enter a valid 10-to-15 digit phone number.';
    }

    if ($formData['email'] !== '' && !filter_var($formData['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Please enter a valid email address or leave the field blank.';
    }

    if (!in_array($formData['service_interest'], $serviceTitles, true)) {
        $errors[] = 'Please select a valid service from the list.';
    }

    $validDate = null;
    if ($formData['preferred_date'] !== '') {
        $dt = DateTime::createFromFormat('Y-m-d', $formData['preferred_date']);
        if (!$dt || $dt->format('Y-m-d') !== $formData['preferred_date']) {
            $errors[] = 'Please enter a valid preferred date (YYYY-MM-DD).';
        } else {
            $validDate = $formData['preferred_date'];
        }
    }

    if (mb_strlen($formData['message']) < 5 || mb_strlen($formData['message']) > 2000) {
        $errors[] = 'Please include a brief enquiry message (5 to 2000 characters).';
    }

    if (empty($errors)) {
        try {
            $pdo = get_db_connection();
            $stmt = $pdo->prepare(
                'INSERT INTO enquiries (full_name, phone, email, service_interest, preferred_date, message)
                 VALUES (:full_name, :phone, :email, :service_interest, :preferred_date, :message)'
            );
            $saved = $stmt->execute([
                ':full_name'        => $formData['full_name'],
                ':phone'            => $formData['phone'],
                ':email'            => $formData['email'] !== '' ? $formData['email'] : null,
                ':service_interest' => $formData['service_interest'],
                ':preferred_date'   => $validDate,
                ':message'          => $formData['message'],
            ]);

            if ($saved) {
                $submitStatus = 'success';
                $submitMessage = 'Your enquiry has been saved to our clinic database. You can also call ' . $clinic['phone_display'] . ' for immediate reception assistance.';
                $formData = [
                    'full_name'        => '',
                    'phone'            => '',
                    'email'            => '',
                    'service_interest' => $preselectedService,
                    'preferred_date'   => '',
                    'message'          => '',
                ];
            } else {
                $submitStatus = 'error';
                $submitMessage = 'Could not record your enquiry in the database. Please call ' . $clinic['phone_display'] . ' directly.';
            }
        } catch (Throwable $ex) {
            $submitStatus = 'error';
            $submitMessage = 'Database connection failed while saving your enquiry. Please verify MySQL setup or call ' . $clinic['phone_display'] . '.';
        }
    } else {
        $submitStatus = 'error';
        $submitMessage = implode(' ', $errors);
    }
}

$activePage = 'contact';
$pageTitle = 'Contact & Enquiries — SURYA DENTAL CLINIC, Prayagraj';
$pageDescription = 'Contact Surya Dental Clinic in Kharkauni, Naini, Prayagraj. Phone 091291 63657, Google Maps directions, and online enquiry form.';

require __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
  <div class="container reveal">
    <p class="eyebrow">Contact &amp; Location</p>
    <h1 class="page-title">Reach Surya Dental Clinic</h1>
    <p class="page-lead">
      Call reception directly, open directions in Google Maps, or submit an appointment enquiry below.
    </p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <div class="contact-info-col reveal">
      <div class="card contact-card">
        <h2 class="card-title">Verified Clinic Contact Details</h2>
        <dl class="verified-dl">
          <div>
            <dt>Clinic Name</dt>
            <dd><?= e($clinic['name']) ?></dd>
          </div>
          <div>
            <dt>Telephone</dt>
            <dd>
              <a href="<?= e($clinic['phone_href']) ?>" class="phone-highlight tabular-nums"><?= e($clinic['phone_display']) ?></a>
            </dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd><?= e($clinic['address']) ?></dd>
          </div>
          <div>
            <dt>Hours Status</dt>
            <dd><?= e($clinic['hours_status']) ?> <span class="text-muted">(Full weekly timetable not yet published)</span></dd>
          </div>
          <div>
            <dt>Google Rating</dt>
            <dd class="tabular-nums"><?= e($clinic['rating']) ?> / 5 from <?= (int) $clinic['reviews_count'] ?> reviews</dd>
          </div>
        </dl>

        <div class="contact-actions">
          <a href="<?= e($clinic['phone_href']) ?>" class="btn btn-primary">Call <?= e($clinic['phone_display']) ?></a>
          <a href="<?= e($clinic['maps_url']) ?>" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Google Maps Directions</a>
        </div>
      </div>
    </div>

    <div class="contact-form-col reveal" id="enquiry-form">
      <div class="card form-card">
        <h2 class="card-title">Send an Appointment Enquiry</h2>
        <p class="card-copy">
          Submissions are validated on the server and saved directly to our MySQL enquiry database.
        </p>

        <?php if ($submitStatus === 'success'): ?>
          <div class="alert alert-success" role="status">
            <strong>Enquiry Saved:</strong> <?= e($submitMessage) ?>
          </div>
        <?php elseif ($submitStatus === 'error'): ?>
          <div class="alert alert-error" role="alert">
            <strong>Unable to Submit:</strong> <?= e($submitMessage) ?>
          </div>
        <?php endif; ?>

        <form method="post" action="contact.php#enquiry-form" class="enquiry-form" id="clinicEnquiryForm">
          <input type="hidden" name="csrf_token" value="<?= e(csrf_token()) ?>">
          <div class="hp-field" aria-hidden="true">
            <label for="website_url">Website</label>
            <input type="text" id="website_url" name="website_url" tabindex="-1" autocomplete="off">
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label for="full_name">Full Name <span aria-hidden="true">*</span></label>
              <input type="text" id="full_name" name="full_name" required maxlength="120" value="<?= e($formData['full_name']) ?>" placeholder="Your full name">
            </div>

            <div class="form-field">
              <label for="phone">Phone Number <span aria-hidden="true">*</span></label>
              <input type="tel" id="phone" name="phone" required maxlength="20" value="<?= e($formData['phone']) ?>" placeholder="e.g. 091291 63657">
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label for="email">Email Address (Optional)</label>
              <input type="email" id="email" name="email" maxlength="160" value="<?= e($formData['email']) ?>" placeholder="you@example.com">
            </div>

            <div class="form-field">
              <label for="service_interest">Treatment / Reason <span aria-hidden="true">*</span></label>
              <select id="service_interest" name="service_interest" required>
                <?php foreach ($serviceTitles as $title): ?>
                  <option value="<?= e($title) ?>" <?= $formData['service_interest'] === $title ? 'selected' : '' ?>>
                    <?= e($title) ?>
                  </option>
                <?php endforeach; ?>
              </select>
            </div>
          </div>

          <div class="form-field">
            <label for="preferred_date">Preferred Visit Date (Optional)</label>
            <input type="date" id="preferred_date" name="preferred_date" value="<?= e($formData['preferred_date']) ?>">
          </div>

          <div class="form-field">
            <label for="message">Enquiry Details <span aria-hidden="true">*</span></label>
            <textarea id="message" name="message" rows="4" required maxlength="2000" placeholder="Briefly describe your dental concern or preferred call-back window..."><?= e($formData['message']) ?></textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-full">Submit Enquiry</button>
        </form>
      </div>
    </div>
  </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
