/**
 * Surya Dental Clinic — Vanilla JS Interactions
 * Theme Switcher, Mobile Drawer, Scroll Reveals, Gallery Filter & Lightbox
 */

(function () {
  'use strict';

  // 1. Dark / Light Theme Toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('surya_theme', next);
      } catch (err) {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.hasAttribute('hidden');
      if (isHidden) {
        mobileDrawer.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileDrawer.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Scroll Reveal Animations (IntersectionObserver)
  const revealNodes = document.querySelectorAll('.reveal');
  if (revealNodes.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
      );
      revealNodes.forEach((node) => observer.observe(node));
    } else {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
    }
  }

  // 4. Gallery Category Filtering
  const filterTabs = document.querySelectorAll('[data-gallery-filter]');
  const galleryItems = document.querySelectorAll('.gallery-item[data-category]');
  if (filterTabs.length > 0 && galleryItems.length > 0) {
    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-gallery-filter') || 'all';
        filterTabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        galleryItems.forEach((item) => {
          const cat = item.getAttribute('data-category');
          item.style.display = filter === 'all' || cat === filter ? '' : 'none';
        });
      });
    });
  }

  // 5. Accessible Gallery Lightbox
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));

  if (lightbox && lightboxImg && triggers.length > 0) {
    let activeIndex = 0;

    function getVisibleTriggers() {
      return triggers.filter((btn) => {
        const parent = btn.closest('.gallery-item');
        return !parent || parent.style.display !== 'none';
      });
    }

    function openAt(indexInVisible) {
      const visible = getVisibleTriggers();
      if (visible.length === 0) return;
      activeIndex = (indexInVisible + visible.length) % visible.length;
      const btn = visible[activeIndex];
      lightboxImg.src = btn.getAttribute('data-lightbox-src') || '';
      lightboxImg.alt = btn.getAttribute('data-lightbox-caption') || '';
      if (lightboxTitle) lightboxTitle.textContent = btn.getAttribute('data-lightbox-title') || '';
      if (lightboxDesc) lightboxDesc.textContent = btn.getAttribute('data-lightbox-caption') || '';
      lightbox.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      lightboxClose?.focus();
    }

    function closeLightbox() {
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const visible = getVisibleTriggers();
        const idx = visible.indexOf(btn);
        openAt(idx >= 0 ? idx : 0);
      });
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', () => openAt(activeIndex - 1));
    lightboxNext?.addEventListener('click', () => openAt(activeIndex + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (lightbox.hasAttribute('hidden')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') openAt(activeIndex - 1);
      if (event.key === 'ArrowRight') openAt(activeIndex + 1);
    });
  }
})();
