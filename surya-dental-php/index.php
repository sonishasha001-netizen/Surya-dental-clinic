<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/helpers.php';

$clinic = clinic_info();
$services = verified_services();
$activePage = 'home';
$loadThree = true;
$pageTitle = 'SURYA DENTAL CLINIC — Dentist in Naini, Prayagraj';
$pageDescription = 'Surya Dental Clinic in Kharkauni, Naini, Prayagraj. Rated 4.5/5 from 26 Google reviews. Teeth whitening, bonding, check-ups, dentures & bridges, emergency care, and extractions.';

require __DIR__ . '/includes/header.php';
?>

<section class="hero-section">
  <div class="hero-bg-media" aria-hidden="true">
    <img
      src="assets/images/hero_dental_suite.jpg"
      alt=""
      loading="eager"
      referrerpolicy="no-referrer"
    >
    <div class="hero-scrim"></div>
  </div>

  <div class="container hero-inner">
    <div class="hero-content reveal">
      <p class="eyebrow hero-eyebrow">
        <span><?= e($clinic['short_name']) ?></span>
        <span aria-hidden="true">·</span>
        <span><?= e($clinic['short_location']) ?></span>
        <span aria-hidden="true">·</span>
        <span><?= e($clinic['hours_status']) ?></span>
      </p>

      <h1 class="hero-title">Where Every Smile Shines</h1>

      <p class="hero-lead">
        Dental care serving patients in Pura Fateh Mohd, Kharkauni, Naini, Prayagraj — offering preventive check-ups, restorative bonding, teeth whitening, dentures &amp; bridges, extractions, and emergency dental attention.
      </p>

      <div class="hero-actions">
        <a href="contact.php#enquiry-form" class="btn btn-primary">Book Appointment</a>
        <a href="<?= e($clinic['phone_href']) ?>" class="btn btn-hero-outline">Call <?= e($clinic['phone_display']) ?></a>
      </div>

      <div class="hero-proof-strip" aria-label="Verified clinic profile highlights">
        <div class="proof-item">
          <div class="proof-value tabular-nums">
            <span class="star-row" aria-hidden="true">★★★★☆</span>
            <span><?= e($clinic['rating']) ?> / 5</span>
          </div>
          <div class="proof-label tabular-nums">Based on <?= (int) $clinic['reviews_count'] ?> Google reviews</div>
        </div>

        <div class="proof-divider" aria-hidden="true"></div>

        <div class="proof-item">
          <div class="proof-value"><?= e($clinic['hours_status']) ?></div>
          <div class="proof-label">Near Bethany Convent School, Naini</div>
        </div>

        <div class="proof-divider" aria-hidden="true"></div>

        <div class="proof-item">
          <div class="proof-value tabular-nums"><?= e($clinic['phone_display']) ?></div>
          <div class="proof-label">Direct clinic reception line</div>
        </div>
      </div>
    </div>
  </div>

  <p class="hero-media-note">Illustrative clinical suite preview</p>
</section>

<section class="section section-alt">
  <div class="container split-grid">
    <div class="reveal">
      <p class="eyebrow">About the Clinic</p>
      <h2 class="section-title">Accessible Dental Care in Naini, Prayagraj</h2>
      <p class="section-copy">
        Located at Pura Fateh Mohd near Bethany Convent School in Kharkauni, Naini, <?= e($clinic['short_name']) ?> provides structured dental consultations, preventive diagnostics, restorative care, and urgent dental assistance for local families and residents across Prayagraj.
      </p>
      <p class="section-copy">
        Every service listed on this website reflects verified details from the clinic's public profile, with transparent appointment enquiry handling and direct telephone access.
      </p>
      <div class="section-actions">
        <a href="about.php" class="btn btn-outline">Read About the Clinic</a>
        <a href="<?= e($clinic['maps_url']) ?>" target="_blank" rel="noopener noreferrer" class="text-link">Get Directions on Google Maps &rarr;</a>
      </div>
    </div>

    <div class="info-stack reveal">
      <div class="card info-card">
        <h3 class="card-title">Verified Clinic Profile</h3>
        <dl class="verified-dl">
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
            <dt>Hours Status</dt>
            <dd><?= e($clinic['hours_status']) ?></dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</section>

<section class="section" id="interactive-3d">
  <div class="container viewer-grid">
    <div class="viewer-copy reveal">
      <p class="eyebrow">Interactive 3D Anatomy</p>
      <h2 class="section-title">Explore Tooth Structure in 3D</h2>
      <p class="section-copy">
        Inspect a multi-layer 3D anatomical molar model directly in your browser. Drag to rotate 360 degrees, switch between enamel surface and internal cutaway anatomy, or examine the mesh geometry.
      </p>

      <div class="anatomy-points">
        <div class="anatomy-row">
          <strong>01. Outer Enamel Crown</strong>
          <span>Translucent protective mineral layer shielding the chewing cusps during biting and daily wear.</span>
        </div>
        <div class="anatomy-row">
          <strong>02. Dentin &amp; Pulp Chamber</strong>
          <span>Supportive inner dentin structure surrounding the vital nerve chamber, evaluated during check-ups and bonding.</span>
        </div>
        <div class="anatomy-row">
          <strong>03. Multi-Root Foundation</strong>
          <span>Anchored molar roots assessed via dental X-rays before restorative bridges or extractions.</span>
        </div>
      </div>
    </div>

    <div class="viewer-stage card reveal">
      <div class="viewer-canvas-wrap" id="tooth3dStage" aria-label="Interactive 3D anatomical molar model">
        <div class="viewer-fallback" id="tooth3dFallback">
          <svg width="88" height="88" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M7.5 4.2C5.4 4.2 3.8 6 4 8.7C4.2 11.4 5.5 13.7 6.5 17.5C7 19.4 7.7 20.5 8.8 20.5C9.8 20.5 10.2 18.8 10.8 16.5C11.2 15.1 11.6 14.5 12 14.5C12.4 14.5 12.8 15.1 13.2 16.5C13.8 18.8 14.2 20.5 15.2 20.5C16.3 20.5 17 19.4 17.5 17.5C18.5 13.7 19.8 11.4 20 8.7C20.2 6 18.6 4.2 16.5 4.2C14.8 4.2 13.5 5 12 5C10.5 5 9.2 4.2 7.5 4.2Z" stroke="currentColor" stroke-width="1.5"/>
          </svg>
          <p>Interactive 3D Molar Viewport</p>
        </div>
      </div>

      <div class="viewer-controls" role="toolbar" aria-label="3D tooth view controls">
        <button type="button" class="viewer-btn is-active" data-tooth-mode="enamel">Enamel</button>
        <button type="button" class="viewer-btn" data-tooth-mode="cutaway">Cutaway</button>
        <button type="button" class="viewer-btn" data-tooth-mode="wireframe">Wireframe</button>
        <button type="button" class="viewer-btn" id="toothRotateToggle" aria-pressed="true">Auto-Rotate: On</button>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <div class="section-header reveal">
      <div>
        <p class="eyebrow">Verified Services</p>
        <h2 class="section-title">Dental Treatments Offered</h2>
      </div>
      <a href="treatments.php" class="btn btn-outline btn-sm">View All Treatments</a>
    </div>

    <div class="cards-grid">
      <?php foreach ($services as $idx => $service): ?>
        <article class="card service-card reveal">
          <div class="service-card-media">
            <img
              src="<?= e($service['image']) ?>"
              alt="<?= e($service['image_label']) ?>"
              loading="lazy"
              referrerpolicy="no-referrer"
            >
          </div>
          <div class="service-card-body">
            <div class="service-index tabular-nums"><?= str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT) ?></div>
            <h3 class="card-title"><?= e($service['title']) ?></h3>
            <p class="card-copy"><?= e($service['summary']) ?></p>
            <div class="card-footer">
              <a href="contact.php?service=<?= rawurlencode($service['title']) ?>#enquiry-form" class="text-link">Enquire &rarr;</a>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-header reveal">
      <div>
        <p class="eyebrow">Visual Preview</p>
        <h2 class="section-title">Clinical Environment &amp; Gallery</h2>
      </div>
      <a href="gallery.php" class="btn btn-outline btn-sm">Open Gallery</a>
    </div>

    <div class="gallery-preview-grid">
      <figure class="card gallery-card reveal">
        <img src="assets/images/hero_dental_suite.jpg" alt="Illustrative dental treatment room visual" loading="lazy" referrerpolicy="no-referrer">
        <figcaption>Treatment Suite · Illustrative Preview</figcaption>
      </figure>
      <figure class="card gallery-card reveal">
        <img src="assets/images/treatment_diagnostics_xray.jpg" alt="Illustrative digital dental radiograph screen visual" loading="lazy" referrerpolicy="no-referrer">
        <figcaption>Digital Diagnostics · Illustrative Preview</figcaption>
      </figure>
      <figure class="card gallery-card reveal">
        <img src="assets/images/treatment_prosthetics_model.jpg" alt="Illustrative ceramic bridge and crown visual" loading="lazy" referrerpolicy="no-referrer">
        <figcaption>Dentures &amp; Bridges · Illustrative Preview</figcaption>
      </figure>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container cta-band card reveal">
    <div class="cta-band-copy">
      <p class="eyebrow">Visit or Contact Us</p>
      <h2 class="section-title">Schedule an Enquiry at Surya Dental Clinic</h2>
      <p class="section-copy">
        <?= e($clinic['address']) ?>
      </p>
    </div>
    <div class="cta-band-actions">
      <a href="contact.php#enquiry-form" class="btn btn-primary">Send Appointment Enquiry</a>
      <a href="<?= e($clinic['phone_href']) ?>" class="btn btn-outline">Call <?= e($clinic['phone_display']) ?></a>
    </div>
  </div>
</section>

<?php require __DIR__ . '/includes/footer.php'; ?>
