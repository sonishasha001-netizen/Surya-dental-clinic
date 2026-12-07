# SURYA DENTAL CLINIC — PHP & MySQL Website

Complete multi-page PHP 8+ and MySQL website for **SURYA DENTAL CLINIC** (Kharkauni, Naini, Prayagraj).

## Folder Structure

- `index.php` — Home page (Hero, Clinic Intro, Interactive 3D Molar, Verified Treatments, Gallery Preview, CTA)
- `about.php` — About Clinic & Patient-Care Approach
- `treatments.php` — Verified Dental Treatments (Teeth Whitening, Bonding, Check-ups, Dentures & Bridges, Emergency Care, Extractions)
- `team.php` — Doctor / Dental Team section (ready for verified practitioner details)
- `gallery.php` — Responsive Gallery with automatic clinic photo scanning + Lightbox
- `contact.php` — Click-to-call, Google Maps directions, and real PHP + MySQL Enquiry Form
- `admin/` — Secure Enquiry Admin Panel (`setup.php`, `login.php`, `dashboard.php`, `logout.php`)
- `config/db.php` & `config/config.example.php` — PDO MySQL database configuration
- `database.sql` — MySQL schema (`enquiries`, `admin_users`)
- `includes/` — Shared header, footer, CSRF, and verified clinic data helpers
- `assets/css/styles.css` — Deep navy / blue / cyan-teal design system with Dark & Light modes
- `assets/js/main.js` — Theme switcher, mobile drawer, scroll animations, gallery filter & lightbox
- `assets/js/tooth3d.js` — Interactive 3D anatomical molar built with Three.js
- `assets/images/clinic/` — Drop authentic clinic photographs (`.jpg`, `.png`, `.webp`) here and they appear automatically on `gallery.php`.

## Deployment Steps (cPanel / Shared Hosting / Local PHP + MySQL)

1. **Create Database & Import Schema**
   - In phpMyAdmin or MySQL CLI, run `database.sql` to create `surya_dental_clinic` with the `enquiries` and `admin_users` tables.
2. **Configure MySQL Credentials**
   - Copy `config/config.example.php` to `config/config.local.php`.
   - Enter your MySQL host, database name, username, and password (or set `DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS` environment variables).
3. **Upload Files**
   - Upload the contents of `surya-dental-php/` to `public_html/` (or your domain root).
4. **Create First Admin Account**
   - Visit `https://yourdomain.com/admin/setup.php` once to create your clinic administrator username and password. The setup script locks automatically afterward.
5. **Add Authentic Clinic Photos & Doctor Info**
   - Place verified clinic photos inside `assets/images/clinic/`.
   - Update `team.php` once verified doctor credentials and portraits are ready.
