/* ═══════════════════════════════════════════
   Noah's Place — Magnetic Hover Effect
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  const magneticItems = document.querySelectorAll('[data-magnetic]');

  if (!magneticItems.length) return;

  const STRENGTH = 0.15; // How strongly items follow the cursor
  const SMOOTHING = 0.12; // Easing factor

  magneticItems.forEach(function (item) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;
    let isHovering = false;

    function lerp(start, end, factor) {
      return start + (end - start) * factor;
    }

    function animate() {
      currentX = lerp(currentX, targetX, SMOOTHING);
      currentY = lerp(currentY, targetY, SMOOTHING);

      item.style.transform = 'translate(' + currentX.toFixed(2) + 'px, ' + currentY.toFixed(2) + 'px)';

      if (Math.abs(currentX - targetX) > 0.01 ||
          Math.abs(currentY - targetY) > 0.01 ||
          isHovering) {
        rafId = requestAnimationFrame(animate);
      } else {
        item.style.transform = '';
        rafId = null;
      }
    }

    function startAnimate() {
      if (rafId === null) {
        rafId = requestAnimationFrame(animate);
      }
    }

    item.addEventListener('mousemove', function (e) {
      const rect = item.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      targetX = (e.clientX - centerX) * STRENGTH;
      targetY = (e.clientY - centerY) * STRENGTH;
    });

    item.addEventListener('mouseenter', function () {
      isHovering = true;
      startAnimate();
    });

    item.addEventListener('mouseleave', function () {
      isHovering = false;
      targetX = 0;
      targetY = 0;
      startAnimate();
    });
  });
})();
