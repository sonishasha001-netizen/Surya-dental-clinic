<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/helpers.php';

$clinic = clinic_info();
$services = verified_services();
$activePage = 'treatments';
$pageTitle = 'Treatments — SURYA DENTAL CLINIC, Prayagraj';
$pageDescription = 'Verified dental services at Surya Dental Clinic: Teeth Whitening, Bonding, Check-ups, Dentures & Bridges, Emergency Care, and Extractions.';

require __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
  <div class="container reveal">
    <p class="eyebrow">Verified Clinical Services</p>
    <h1 class="page-title">Dental Treatments</h1>
    <p class="page-lead">
      Only the verified services listed for <?= e($clinic['short_name']) ?> are displayed below. Contact reception to discuss suitability and appointment availability.
    </p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="treatments-grid">
      <?php foreach ($services as $idx => $service): ?>
        <article class="card treatment-card reveal" id="<?= e($service['slug']) ?>">
          <div class="treatment-media">
            <img
              src="<?= e($service['image']) ?>"
              alt="<?= e($service['image_label']) ?>"
              loading="lazy"
              referrerpolicy="no-referrer"
            >
          </div>
          <div class="treatment-body">
            <div class="service-index tabular-nums"><?= str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT) ?></div>
            <h2 class="card-title"><?= e($service['title']) ?></h2>
            <p class="card-copy"><?= e($service['summary']) ?></p>
            <p class="treatment-focus">
              <strong>Typical focus:</strong> <?= e($service['focus']) ?>
            </p>
            <div class="card-footer">
              <a href="contact.php?service=<?= rawurlencode($service['title']) ?>#enquiry-form" class="btn btn-primary btn-sm">
                Enquire About <?= e($service['title']) ?>
              </a>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container cta-band card reveal">
    <div class="cta-band-copy">
      <p class="eyebrow">Urgent Dental Concern?</p>
      <h2 class="section-title">Call Reception Directly</h2>
      <p class="section-copy">
        For toothache, swelling, or urgent dental care inquiries, call <?= e($clinic['phone_display']) ?> or send an enquiry online.
      </p>
    </div>
    <div class="cta-band-actions">
      <a href="<?= e($clinic['phone_href']) ?>" class="btn btn-primary">Call <?= e($clinic['phone_display']) ?></a>
      <a href="contact.php#enquiry-form" class="btn btn-outline">Online Enquiry Form</a>
    </div>
  </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
