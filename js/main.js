/* ═══════════════════════════════════════════
   Noah's Place — Main Orchestrator
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Preloader / Page Reveal ── */
  document.addEventListener('DOMContentLoaded', function () {
    // Small delay to ensure everything renders
    setTimeout(function () {
      document.body.classList.add('is-loaded');
    }, 100);
  });

  /* ── Intersection Observer for generic reveals ── */
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements that might not be covered by GSAP
    document.querySelectorAll('.gs-reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ── Hero CTA click → scroll to services ── */
  const heroCta = document.getElementById('hero-cta-btn');
  if (heroCta) {
    heroCta.addEventListener('click', function () {
      const services = document.getElementById('servicii');
      if (services) {
        const headerHeight = document.getElementById('header')?.offsetHeight || 0;
        const top = services.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  }

  /* ── Current year in copyright ── */
  const copyrightEl = document.querySelector('.footer__copyright');
  if (copyrightEl) {
    const year = new Date().getFullYear();
    copyrightEl.innerHTML = copyrightEl.innerHTML.replace('2024', year);
  }

  /* ── Performance: reduce animations on low-end devices ── */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--duration-fast', '0s');
    document.documentElement.style.setProperty('--duration-normal', '0s');
    document.documentElement.style.setProperty('--duration-slow', '0s');
    document.documentElement.style.setProperty('--duration-glacial', '0s');

    // Stop carousel animation
    const track = document.getElementById('reviews-track');
    if (track) {
      track.style.animation = 'none';
    }
  }

  /* ── Accordion Logic ── */
  const accordionHeaders = document.querySelectorAll('.accordion__header');
  accordionHeaders.forEach(function (header) {
    header.addEventListener('click', function () {
      const item = this.parentElement;
      const content = item.querySelector('.accordion__content');
      const isActive = item.classList.contains('is-active');

      // Close all
      document.querySelectorAll('.accordion__item').forEach(function (otherItem) {
        otherItem.classList.remove('is-active');
        const otherContent = otherItem.querySelector('.accordion__content');
        if (otherContent) {
          otherContent.style.maxHeight = null;
        }
      });

      if (!isActive) {
        item.classList.add('is-active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });

  /* ── Console Signature ── */
  console.log(
    '%c✦ Noah\'s Place %c— Frumusețea ta, atinsă de îngeri.',
    'color: #D4AF37; font-size: 16px; font-weight: bold; font-family: serif;',
    'color: #6B6262; font-size: 12px; font-family: sans-serif;'
  );
})();
