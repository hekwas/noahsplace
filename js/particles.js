/* ═══════════════════════════════════════════
   Noah's Place — Gold Particles on Hero CTA
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  const canvas = document.getElementById('particles-canvas');
  const ctaBtn = document.getElementById('hero-cta-btn');

  if (!canvas || !ctaBtn) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let isHovering = false;
  let animationId = null;

  function resizeCanvas() {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;
    canvas.width = heroEl.offsetWidth;
    canvas.height = heroEl.offsetHeight;
  }

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 3 + 1.5;
      this.speedX = (Math.random() - 0.5) * 1.5;
      this.speedY = -(Math.random() * 2 + 0.8);
      this.opacity = Math.random() * 0.7 + 0.3;
      this.decay = Math.random() * 0.015 + 0.008;
      this.gold = Math.random() > 0.5;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity -= this.decay;
      this.size *= 0.995;
    }

    draw() {
      if (this.opacity <= 0) return;
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.gold ? '#D4AF37' : '#E3C16F';
      ctx.shadowColor = this.gold ? '#D4AF37' : '#E3C16F';
      ctx.shadowBlur = 6;
      ctx.beginPath();

      // Star shape for some particles
      if (this.size > 2.5) {
        this.drawStar(this.x, this.y, 4, this.size, this.size * 0.4);
      } else {
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      }

      ctx.fill();
      ctx.restore();
    }

    drawStar(cx, cy, spikes, outerRadius, innerRadius) {
      let rot = (Math.PI / 2) * 3;
      let step = Math.PI / spikes;

      ctx.beginPath();
      ctx.moveTo(cx, cy - outerRadius);

      for (let i = 0; i < spikes; i++) {
        ctx.lineTo(
          cx + Math.cos(rot) * outerRadius,
          cy + Math.sin(rot) * outerRadius
        );
        rot += step;

        ctx.lineTo(
          cx + Math.cos(rot) * innerRadius,
          cy + Math.sin(rot) * innerRadius
        );
        rot += step;
      }

      ctx.lineTo(cx, cy - outerRadius);
      ctx.closePath();
    }
  }

  function spawnParticles() {
    if (!isHovering) return;

    const rect = ctaBtn.getBoundingClientRect();
    const heroRect = canvas.getBoundingClientRect();

    const baseX = rect.left - heroRect.left + rect.width / 2;
    const baseY = rect.top - heroRect.top;

    for (let i = 0; i < 2; i++) {
      const x = baseX + (Math.random() - 0.5) * rect.width * 0.8;
      const y = baseY + (Math.random() - 0.5) * 10;
      particles.push(new Particle(x, y));
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(function (p) {
      return p.opacity > 0;
    });

    particles.forEach(function (p) {
      p.update();
      p.draw();
    });

    if (isHovering) {
      spawnParticles();
    }

    if (particles.length > 0 || isHovering) {
      animationId = requestAnimationFrame(animate);
    } else {
      animationId = null;
    }
  }

  function startAnimation() {
    if (animationId === null) {
      animate();
    }
  }

  ctaBtn.addEventListener('mouseenter', function () {
    isHovering = true;
    startAnimation();
  });

  ctaBtn.addEventListener('mouseleave', function () {
    isHovering = false;
  });

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
})();
