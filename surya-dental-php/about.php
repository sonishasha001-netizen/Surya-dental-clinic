<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/helpers.php';

$clinic = clinic_info();
$activePage = 'about';
$pageTitle = 'About Clinic — SURYA DENTAL CLINIC, Prayagraj';
$pageDescription = 'Learn about Surya Dental Clinic in Kharkauni, Naini, Prayagraj — clinic location, patient-care approach, and verified services.';

require __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
  <div class="container reveal">
    <p class="eyebrow">About the Clinic</p>
    <h1 class="page-title"><?= e($clinic['name']) ?></h1>
    <p class="page-lead">
      Serving patients in Kharkauni, Naini, Prayagraj with essential preventive, cosmetic, restorative, and emergency dental care.
    </p>
  </div>
</section>

<section class="section">
  <div class="container split-grid">
    <div class="reveal">
      <h2 class="section-title">Clinic Introduction</h2>
      <p class="section-copy">
        <?= e($clinic['short_name']) ?> is a local dental practice situated at Pura Fateh Mohd, near Bethany Convent School in Kharkauni, Naini, Prayagraj, Uttar Pradesh.
      </p>
      <p class="section-copy">
        Our focus is straightforward: clear diagnosis, attentive patient communication, and timely care across routine check-ups, teeth whitening, tooth bonding, dentures &amp; bridges, extractions, and urgent dental visits.
      </p>
      <div class="section-actions">
        <a href="treatments.php" class="btn btn-primary">Explore Treatments</a>
        <a href="contact.php#enquiry-form" class="btn btn-outline">Contact Reception</a>
      </div>
    </div>

    <figure class="media-frame reveal">
      <img
        src="assets/images/hero_dental_suite.jpg"
        alt="Illustrative clinical environment visual"
        loading="lazy"
        referrerpolicy="no-referrer"
      >
      <figcaption class="media-caption">Illustrative dental suite visual — authentic clinic photographs can be uploaded to the Gallery.</figcaption>
    </figure>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-header reveal">
      <div>
        <p class="eyebrow">Patient-Care Approach</p>
        <h2 class="section-title">How We Approach Every Visit</h2>
      </div>
    </div>

    <div class="cards-grid">
      <article class="card reveal">
        <div class="service-index">01</div>
        <h3 class="card-title">Diagnostic Clarity</h3>
        <p class="card-copy">
          Every treatment begins with an examination and discussion of findings so patients understand their dental condition before deciding on care.
        </p>
      </article>

      <article class="card reveal">
        <div class="service-index">02</div>
        <h3 class="card-title">Clean Clinical Hygiene</h3>
        <p class="card-copy">
          Structured instrument handling, sterile clinical surfaces, and organized operatory protocols guide daily patient appointments.
        </p>
      </article>

      <article class="card reveal">
        <div class="service-index">03</div>
        <h3 class="card-title">Accessible Naini Location</h3>
        <p class="card-copy">
          Conveniently reachable near Bethany Convent School in Kharkauni, Naini, with clinic reception reachable directly at <?= e($clinic['phone_display']) ?>.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="card verified-summary-card reveal">
      <div>
        <p class="eyebrow">Verified Google Business Profile Details</p>
        <h2 class="section-title">Public Clinic Summary</h2>
      </div>
      <dl class="verified-dl verified-dl-grid">
        <div>
          <dt>Clinic Name</dt>
          <dd><?= e($clinic['name']) ?></dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd><?= e($clinic['category']) ?></dd>
        </div>
        <div>
          <dt>Google Rating</dt>
          <dd class="tabular-nums"><?= e($clinic['rating']) ?> / 5 (<?= (int) $clinic['reviews_count'] ?> reviews)</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd><?= e($clinic['hours_status']) ?></dd>
        </div>
        <div>
          <dt>Telephone</dt>
          <dd><a href="<?= e($clinic['phone_href']) ?>" class="table-link"><?= e($clinic['phone_display']) ?></a></dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd><?= e($clinic['address']) ?></dd>
        </div>
      </dl>
    </div>
  </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
