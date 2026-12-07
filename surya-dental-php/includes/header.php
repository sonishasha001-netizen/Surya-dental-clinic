<?php
/**
 * Shared Site Header & Navigation
 * Usage: define $pageTitle, $pageDescription, $activePage, and optional $basePath before requiring.
 */

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
send_security_headers();

$clinic = clinic_info();
$basePath = $basePath ?? '';
$activePage = $activePage ?? 'home';
$pageTitle = $pageTitle ?? ($clinic['name'] . ' — Naini, Prayagraj');
$pageDescription = $pageDescription ?? 'Surya Dental Clinic in Kharkauni, Naini, Prayagraj. Teeth whitening, bonding, check-ups, dentures & bridges, emergency care, and extractions.';
?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= e($pageTitle) ?></title>
  <meta name="description" content="<?= e($pageDescription) ?>">
  <meta property="og:title" content="<?= e($pageTitle) ?>">
  <meta property="og:description" content="<?= e($pageDescription) ?>">
  <meta property="og:type" content="website">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?= e($basePath) ?>assets/css/styles.css">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem('surya_theme');
        if (saved === 'light' || saved === 'dark') {
          document.documentElement.setAttribute('data-theme', saved);
        }
      } catch (e) {}
    })();
  </script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" id="siteHeader">
    <div class="container header-inner">
      <a href="<?= e($basePath) ?>index.php" class="brand-wordmark" aria-label="Surya Dental Clinic Home">
        <span class="brand-crest" aria-hidden="true">
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <defs>
              <linearGradient id="suryaCrestGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#38BDF8"/>
                <stop offset="55%" stop-color="#06B6D4"/>
                <stop offset="100%" stop-color="#2563EB"/>
              </linearGradient>
            </defs>
            <rect x="1.25" y="1.25" width="37.5" height="37.5" rx="11" fill="rgba(7, 19, 41, 0.92)" stroke="url(#suryaCrestGrad)" stroke-width="1.35"/>
            <path d="M11.5 11.2C14.2 8.9 17 8 20 8C23 8 25.8 8.9 28.5 11.2" stroke="url(#suryaCrestGrad)" stroke-width="1.3" stroke-linecap="round"/>
            <path d="M20 5.6V7.1M13.6 7.1L14.5 8.3M26.4 7.1L25.5 8.3" stroke="#38BDF8" stroke-width="1.25" stroke-linecap="round"/>
            <path d="M14.7 13.6C12.3 13.6 10.6 15.6 10.9 18.6C11.2 21.6 12.6 24.3 13.6 28.1C14.1 30.1 14.9 31.2 16.1 31.2C17.2 31.2 17.7 29.4 18.4 26.8C18.9 25.2 19.4 24.5 20 24.5C20.6 24.5 21.1 25.2 21.6 26.8C22.3 29.4 22.8 31.2 23.9 31.2C25.1 31.2 25.9 30.1 26.4 28.1C27.4 24.3 28.8 21.6 29.1 18.6C29.4 15.6 27.7 13.6 25.3 13.6C23.5 13.6 22 14.6 20 14.6C18 14.6 16.5 13.6 14.7 13.6Z" stroke="#F8FAFC" stroke-width="1.65" stroke-linejoin="round"/>
            <path d="M15.4 17.3C16.9 16.6 18.4 17.1 20 17.1C21.6 17.1 23.1 16.6 24.6 17.3" stroke="url(#suryaCrestGrad)" stroke-width="1.25" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="brand-lockup">
          <span class="brand-primary">Surya</span>
          <span class="brand-divider" aria-hidden="true"></span>
          <span class="brand-secondary">Dental Clinic</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="Primary navigation">
        <?php foreach (nav_items($basePath) as $item): ?>
          <a
            href="<?= e($item['href']) ?>"
            class="nav-link <?= $activePage === $item['slug'] ? 'is-active' : '' ?>"
            <?= $activePage === $item['slug'] ? 'aria-current="page"' : '' ?>
          ><?= e($item['label']) ?></a>
        <?php endforeach; ?>
      </nav>

      <div class="header-actions">
        <button
          type="button"
          class="theme-toggle"
          id="themeToggle"
          aria-label="Switch color theme"
          title="Toggle light or dark mode"
        >
          <span class="theme-icon-sun" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
            </svg>
          </span>
          <span class="theme-icon-moon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            </svg>
          </span>
        </button>

        <a href="<?= e($basePath) ?>contact.php#enquiry-form" class="btn btn-primary btn-sm nav-cta">Book Visit</a>

        <button
          type="button"
          class="mobile-menu-btn"
          id="mobileMenuBtn"
          aria-expanded="false"
          aria-controls="mobileDrawer"
          aria-label="Open navigation menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 7h16M4 12h16M4 17h16"></path>
          </svg>
        </button>
      </div>
    </div>

    <div class="mobile-drawer" id="mobileDrawer" hidden>
      <div class="container mobile-drawer-inner">
        <?php foreach (nav_items($basePath) as $item): ?>
          <a
            href="<?= e($item['href']) ?>"
            class="mobile-nav-link <?= $activePage === $item['slug'] ? 'is-active' : '' ?>"
          ><?= e($item['label']) ?></a>
        <?php endforeach; ?>
        <div class="mobile-drawer-actions">
          <a href="<?= e($clinic['phone_href']) ?>" class="btn btn-outline">Call <?= e($clinic['phone_display']) ?></a>
          <a href="<?= e($basePath) ?>contact.php#enquiry-form" class="btn btn-primary">Book Appointment</a>
        </div>
      </div>
    </div>
  </header>

  <main id="main-content">
