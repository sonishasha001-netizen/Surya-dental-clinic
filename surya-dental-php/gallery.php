<?php
declare(strict_types=1);

require_once __DIR__ . '/includes/helpers.php';

$clinic = clinic_info();
$activePage = 'gallery';
$pageTitle = 'Gallery — SURYA DENTAL CLINIC, Prayagraj';
$pageDescription = 'Clinic and clinical photography gallery for Surya Dental Clinic in Naini, Prayagraj.';

// Scan for real clinic photographs dropped into assets/images/clinic/
$clinicPhotoDir = __DIR__ . '/assets/images/clinic';
$clinicPhotos = [];
if (is_dir($clinicPhotoDir)) {
    $files = glob($clinicPhotoDir . '/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', GLOB_BRACE) ?: [];
    sort($files);
    foreach ($files as $filePath) {
        $fileName = basename($filePath);
        $label = ucwords(str_replace(['-', '_'], ' ', pathinfo($fileName, PATHINFO_FILENAME)));
        $clinicPhotos[] = [
            'src'      => 'assets/images/clinic/' . rawurlencode($fileName),
            'title'    => $label,
            'category' => 'clinic',
            'caption'  => 'Verified clinic photograph — ' . $label,
        ];
    }
}

$illustrativeVisuals = [
    [
        'src'      => 'assets/images/hero_dental_suite.jpg',
        'title'    => 'Clinical Treatment Suite',
        'category' => 'illustrative',
        'caption'  => 'Illustrative dental suite visual (not an on-site photo of Surya Dental Clinic)',
    ],
    [
        'src'      => 'assets/images/treatment_whitening_care.jpg',
        'title'    => 'Hygiene & Whitening Tray',
        'category' => 'illustrative',
        'caption'  => 'Illustrative whitening instrument visual (not an on-site photo of Surya Dental Clinic)',
    ],
    [
        'src'      => 'assets/images/treatment_diagnostics_xray.jpg',
        'title'    => 'Digital Radiograph Review',
        'category' => 'illustrative',
        'caption'  => 'Illustrative dental X-ray workstation visual (not an on-site photo of Surya Dental Clinic)',
    ],
    [
        'src'      => 'assets/images/treatment_prosthetics_model.jpg',
        'title'    => 'Ceramic Crown & Bridge Model',
        'category' => 'illustrative',
        'caption'  => 'Illustrative prosthetic restoration visual (not an on-site photo of Surya Dental Clinic)',
    ],
];

$allItems = array_merge($clinicPhotos, $illustrativeVisuals);

require __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
  <div class="container reveal">
    <p class="eyebrow">Clinic Visuals</p>
    <h1 class="page-title">Clinic Gallery</h1>
    <p class="page-lead">
      Click any image to inspect it in full-screen lightbox view. Verified on-site clinic photos added to <code>assets/images/clinic/</code> appear automatically.
    </p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="gallery-toolbar reveal">
      <div class="filter-tabs" role="tablist" aria-label="Filter gallery items">
        <button type="button" class="filter-tab is-active" data-gallery-filter="all">All Visuals (<?= count($allItems) ?>)</button>
        <button type="button" class="filter-tab" data-gallery-filter="clinic">Clinic Photos (<?= count($clinicPhotos) ?>)</button>
        <button type="button" class="filter-tab" data-gallery-filter="illustrative">Illustrative Previews (<?= count($illustrativeVisuals) ?>)</button>
      </div>
    </div>

    <?php if (empty($clinicPhotos)): ?>
      <div class="card gallery-upload-note reveal">
        <strong>Authentic Clinic Photos Notice:</strong> No on-site clinic photographs were bundled yet. Place verified photos from Surya Dental Clinic's Google Business Profile (interior, X-rays, orthodontic/braces cases, dental impressions) inside <code>assets/images/clinic/</code> and they will automatically appear under <em>Clinic Photos</em>.
      </div>
    <?php endif; ?>

    <div class="gallery-grid" id="galleryGrid">
      <?php foreach ($allItems as $idx => $item): ?>
        <figure class="card gallery-item reveal" data-category="<?= e($item['category']) ?>">
          <button
            type="button"
            class="gallery-trigger"
            data-lightbox-index="<?= (int) $idx ?>"
            data-lightbox-src="<?= e($item['src']) ?>"
            data-lightbox-title="<?= e($item['title']) ?>"
            data-lightbox-caption="<?= e($item['caption']) ?>"
            aria-label="Open <?= e($item['title']) ?> in lightbox"
          >
            <img src="<?= e($item['src']) ?>" alt="<?= e($item['caption']) ?>" loading="lazy" referrerpolicy="no-referrer">
          </button>
          <figcaption class="gallery-item-meta">
            <strong><?= e($item['title']) ?></strong>
            <span><?= e($item['caption']) ?></span>
          </figcaption>
        </figure>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<div class="lightbox" id="galleryLightbox" role="dialog" aria-modal="true" aria-labelledby="lightboxTitle" hidden>
  <button type="button" class="lightbox-close" id="lightboxClose" aria-label="Close lightbox">&times;</button>
  <button type="button" class="lightbox-nav lightbox-prev" id="lightboxPrev" aria-label="Previous image">&lsaquo;</button>
  <div class="lightbox-content">
    <img id="lightboxImg" src="" alt="">
    <div class="lightbox-caption">
      <h2 id="lightboxTitle"></h2>
      <p id="lightboxDesc"></p>
    </div>
  </div>
  <button type="button" class="lightbox-nav lightbox-next" id="lightboxNext" aria-label="Next image">&rsaquo;</button>
</div>

<?php require __DIR__ . '/includes/footer.php'; ?>
