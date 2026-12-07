<?php
/**
 * Shared Clinic Data, Security & Template Helpers
 * All clinic metadata strictly matches verified Google Business Profile details.
 */

declare(strict_types=1);

function start_secure_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }

    $isHttps = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'domain'   => '',
        'secure'   => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);

    session_start();
}

function send_security_headers(): void
{
    if (!headers_sent()) {
        header('X-Content-Type-Options: nosniff');
        header('Referrer-Policy: strict-origin-when-cross-origin');
    }
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function csrf_token(): string
{
    start_secure_session();
    if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verify_csrf_token(?string $submittedToken): bool
{
    start_secure_session();
    if (empty($_SESSION['csrf_token']) || !is_string($submittedToken)) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $submittedToken);
}

function clinic_info(): array
{
    return [
        'name'           => 'SURYA DENTAL CLINIC',
        'short_name'     => 'Surya Dental Clinic',
        'category'       => 'Dentist',
        'rating'         => '4.5',
        'reviews_count'  => 26,
        'phone_display'  => '091291 63657',
        'phone_href'     => 'tel:+919129163657',
        'address'        => 'Pura Fateh Mohd, Near Bethany Convent School, Kharkauni, Naini, Prayagraj, Uttar Pradesh 211008, India',
        'short_location' => 'Kharkauni, Naini, Prayagraj',
        'hours_status'   => 'Open · Closes at 9 PM',
        'maps_url'       => 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode('SURYA DENTAL CLINIC, Pura Fateh Mohd, Near Bethany Convent School, Kharkauni, Naini, Prayagraj, Uttar Pradesh 211008, India'),
    ];
}

function verified_services(): array
{
    return [
        [
            'slug'        => 'teeth-whitening',
            'title'       => 'Teeth Whitening',
            'summary'     => 'Professional stain removal and shade brightening performed under clinical supervision to restore natural tooth lustre safely.',
            'focus'       => 'Surface discoloration, tea/coffee staining, and enamel-safe shade care.',
            'image'       => 'assets/images/service_teeth_whitening.jpg',
            'image_label' => 'Natural bright smile showing clean healthy white teeth',
        ],
        [
            'slug'        => 'bonding',
            'title'       => 'Bonding',
            'summary'     => 'Tooth-coloured composite resin restoration used to repair minor chips, close small gaps, and reshape worn tooth edges.',
            'focus'       => 'Conservative enamel repair, chipped edges, and natural shade matching.',
            'image'       => 'assets/images/service_tooth_bonding.jpg',
            'image_label' => 'Close-up cosmetic tooth bonding and composite resin restoration',
        ],
        [
            'slug'        => 'check-ups',
            'title'       => 'Check-ups',
            'summary'     => 'Routine oral examinations, dental imaging review, and preventive guidance to identify decay or gum concerns early.',
            'focus'       => 'Comprehensive oral screening, diagnostic review, and preventive planning.',
            'image'       => 'assets/images/service_dental_checkup.jpg',
            'image_label' => 'Dentist examining a patient during a routine dental check-up',
        ],
        [
            'slug'        => 'dentures-bridges',
            'title'       => 'Dentures & Bridges',
            'summary'     => 'Custom-fitted removable dentures and fixed bridges designed to restore chewing function, bite balance, and natural smile support.',
            'focus'       => 'Missing tooth replacement, bite stability, and prosthetic fit evaluation.',
            'image'       => 'assets/images/service_dentures_bridges.jpg',
            'image_label' => 'Custom porcelain dental bridge and partial denture prosthetics',
        ],
        [
            'slug'        => 'emergency-care',
            'title'       => 'Emergency Care',
            'summary'     => 'Prompt clinical assessment for acute toothache, swelling, broken restorations, or sudden dental trauma.',
            'focus'       => 'Urgent pain evaluation, stabilization, and immediate next-step care.',
            'image'       => 'assets/images/service_emergency_care.jpg',
            'image_label' => 'Dentist providing urgent dental care in a modern clinical operatory',
        ],
        [
            'slug'        => 'extractions',
            'title'       => 'Extractions',
            'summary'     => 'Careful removal of severely decayed, fractured, or non-restorable teeth with clear post-procedure recovery guidance.',
            'focus'       => 'Gentle clinical extraction protocol and post-extraction healing care.',
            'image'       => 'assets/images/service_extractions.jpg',
            'image_label' => 'Sterile dental extraction instruments alongside a diagnostic molar radiograph',
        ],
    ];
}

function nav_items(string $basePath = ''): array
{
    return [
        ['slug' => 'home',       'label' => 'Home',       'href' => $basePath . 'index.php'],
        ['slug' => 'about',      'label' => 'About',      'href' => $basePath . 'about.php'],
        ['slug' => 'treatments', 'label' => 'Treatments', 'href' => $basePath . 'treatments.php'],
        ['slug' => 'team',       'label' => 'Team',       'href' => $basePath . 'team.php'],
        ['slug' => 'gallery',    'label' => 'Gallery',    'href' => $basePath . 'gallery.php'],
        ['slug' => 'contact',    'label' => 'Contact',    'href' => $basePath . 'contact.php'],
    ];
}
