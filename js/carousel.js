/* ═══════════════════════════════════════════
   Noah's Place — Infinite Reviews Carousel
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  const track = document.getElementById('reviews-track');
  if (!track) return;

  let isPaused = false;
  let scrollPos = 0;
  const SPEED = 0.5; // pixels per frame

  // Calculate total width of original cards (first half)
  function getHalfWidth() {
    const cards = track.querySelectorAll('.review-card');
    const totalCards = cards.length;
    const halfCards = totalCards / 2;
    let width = 0;

    for (let i = 0; i < halfCards; i++) {
      width += cards[i].offsetWidth;
    }

    // Add gap
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    width += gap * (halfCards);

    return width;
  }

  function animate() {
    if (!isPaused) {
      scrollPos += SPEED;

      const halfWidth = getHalfWidth();
      if (scrollPos >= halfWidth) {
        scrollPos -= halfWidth;
      }

      track.style.transform = 'translateX(-' + scrollPos + 'px)';
    }

    requestAnimationFrame(animate);
  }

  // Pause on hover
  track.addEventListener('mouseenter', function () {
    isPaused = true;
  });

  track.addEventListener('mouseleave', function () {
    isPaused = false;
  });

  // Touch support
  track.addEventListener('touchstart', function () {
    isPaused = true;
  }, { passive: true });

  track.addEventListener('touchend', function () {
    isPaused = false;
  });

  // Start animation
  requestAnimationFrame(animate);
})();
