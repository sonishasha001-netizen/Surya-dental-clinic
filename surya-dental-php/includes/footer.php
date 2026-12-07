<?php
/**
 * Shared Site Footer & Client Scripts
 */

declare(strict_types=1);

$clinic = clinic_info();
$basePath = $basePath ?? '';
$loadThree = $loadThree ?? false;
?>
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand-col">
        <a href="<?= e($basePath) ?>index.php" class="brand-wordmark footer-logo" aria-label="Surya Dental Clinic Home">
          <span class="brand-lockup">
            <span class="brand-primary">Surya</span>
            <span class="brand-divider" aria-hidden="true"></span>
            <span class="brand-secondary">Dental Clinic</span>
          </span>
        </a>
        <p class="footer-desc">
          Dental care in Kharkauni, Naini, Prayagraj. Rated <?= e($clinic['rating']) ?>/5 across <?= (int) $clinic['reviews_count'] ?> Google reviews.
        </p>
        <p class="footer-meta">
          <span><?= e($clinic['category']) ?></span>
          <span aria-hidden="true">·</span>
          <span><?= e($clinic['hours_status']) ?></span>
        </p>
      </div>

      <div>
        <h3 class="footer-heading">Navigation</h3>
        <ul class="footer-links">
          <?php foreach (nav_items($basePath) as $item): ?>
            <li><a href="<?= e($item['href']) ?>"><?= e($item['label']) ?></a></li>
          <?php endforeach; ?>
        </ul>
      </div>

      <div>
        <h3 class="footer-heading">Clinic Location &amp; Contact</h3>
        <address class="footer-address">
          <?= e($clinic['address']) ?>
        </address>
        <div class="footer-contact-links">
          <a href="<?= e($clinic['phone_href']) ?>" class="footer-link-strong">Call <?= e($clinic['phone_display']) ?></a>
          <a href="<?= e($clinic['maps_url']) ?>" target="_blank" rel="noopener noreferrer">Open Google Maps Directions</a>
        </div>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>&copy; <?= date('Y') ?> <?= e($clinic['name']) ?>, Prayagraj. All rights reserved.</p>
      <div class="footer-bottom-links">
        <a href="<?= e($basePath) ?>admin/login.php">Clinic Admin</a>
      </div>
    </div>
  </footer>

  <script src="<?= e($basePath) ?>assets/js/main.js" defer></script>
  <?php if ($loadThree): ?>
    <script type="module" src="<?= e($basePath) ?>assets/js/tooth3d.js"></script>
  <?php endif; ?>
</body>
</html>
