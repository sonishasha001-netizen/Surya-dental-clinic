<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/helpers.php';

$clinic = clinic_info();
$activePage = 'team';
$pageTitle = 'Doctor & Dental Team — SURYA DENTAL CLINIC, Prayagraj';
$pageDescription = 'Dental team information section for Surya Dental Clinic, Naini, Prayagraj.';

require __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
  <div class="container reveal">
    <p class="eyebrow">Clinicians &amp; Staff</p>
    <h1 class="page-title">Doctor &amp; Dental Team</h1>
    <p class="page-lead">
      Verified practitioner names, qualifications, and portraits are published here only once confirmed by the clinic.
    </p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="card team-notice-card reveal">
      <div class="team-avatar-placeholder" aria-hidden="true">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 21a8 8 0 0 0-16 0"></path>
          <circle cx="12" cy="8" r="4"></circle>
        </svg>
      </div>
      <div class="team-notice-body">
        <p class="eyebrow">Profile Pending Verification</p>
        <h2 class="section-title">Doctor Details Ready to Be Added</h2>
        <p class="section-copy">
          In accordance with clinic accuracy standards, no doctor name, dental degree, registration number, or years of experience are fabricated on this page.
        </p>
        <p class="section-copy">
          Once <?= e($clinic['short_name']) ?> supplies verified practitioner details and portrait photography, they can be placed directly into <code>team.php</code>.
        </p>
        <div class="section-actions">
          <a href="<?= e($clinic['phone_href']) ?>" class="btn btn-primary">Call <?= e($clinic['phone_display']) ?></a>
          <a href="contact.php#enquiry-form" class="btn btn-outline">Send an Enquiry</a>
        </div>
      </div>
    </div>
  </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
