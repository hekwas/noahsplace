/* ═══════════════════════════════════════════
   Noah's Place — GSAP + ScrollTrigger Animations
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  // Wait for GSAP to be available
  function initAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setTimeout(initAnimations, 100);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ═══════════════════════════
       1. HERO — Fade in + Slide up
       ═══════════════════════════ */
    const heroContent = document.querySelector('.hero__content');
    const heroScroll = document.querySelector('.hero__scroll');

    if (heroContent) {
      heroContent.classList.remove('gs-hidden');

      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .from('.hero__tagline', {
          opacity: 0,
          y: 20,
          duration: 0.8,
          delay: 0.3
        })
        .from('.hero__title', {
          opacity: 0,
          y: 40,
          duration: 1,
          filter: 'blur(8px)',
        }, '-=0.4')
        .from('.hero__subtitle', {
          opacity: 0,
          y: 20,
          duration: 0.8
        }, '-=0.5')
        .from('.hero__cta', {
          opacity: 0,
          y: 20,
          scale: 0.95,
          duration: 0.8
        }, '-=0.4');
    }

    if (heroScroll) {
      heroScroll.classList.remove('gs-hidden');
      gsap.from(heroScroll, {
        opacity: 0,
        y: 10,
        duration: 1,
        delay: 2.2,
        ease: 'power2.out'
      });
    }

    /* ═══════════════════════════
       2. SERVICES — Stagger reveal
       ═══════════════════════════ */
    const serviceCards = gsap.utils.toArray('.services .service-card');

    if (serviceCards.length) {
      serviceCards.forEach(function (card) {
        card.classList.remove('gs-reveal');
      });

      gsap.from(serviceCards, {
        scrollTrigger: {
          trigger: '.services__grid',
          start: 'top 80%',
          end: 'top 30%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -60,
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }

    // Detailed services menu reveal
    const servicesMenu = document.querySelector('.services-menu');
    if (servicesMenu) {
      gsap.from(servicesMenu, {
        scrollTrigger: {
          trigger: servicesMenu,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out'
      });
    }

    /* ═══════════════════════════
       3. ABOUT — Split reveal + Parallax
       ═══════════════════════════ */
    const aboutImgWrap = document.querySelector('.about__image-wrap');
    const aboutContent = document.querySelector('.about__content');
    const aboutParallaxImg = document.getElementById('about-parallax-img');

    if (aboutImgWrap) {
      aboutImgWrap.classList.remove('gs-reveal');

      gsap.from(aboutImgWrap, {
        scrollTrigger: {
          trigger: '.about__inner',
          start: 'top 75%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        x: -80,
        duration: 1.2,
        ease: 'power3.out'
      });
    }

    if (aboutContent) {
      aboutContent.classList.remove('gs-reveal');

      gsap.from(aboutContent, {
        scrollTrigger: {
          trigger: '.about__inner',
          start: 'top 75%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        x: 80,
        duration: 1.2,
        delay: 0.2,
        ease: 'power3.out'
      });
    }

    // Parallax on about image
    if (aboutParallaxImg) {
      gsap.to(aboutParallaxImg, {
        scrollTrigger: {
          trigger: '.about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        },
        y: -60,
        ease: 'none'
      });
    }

    /* ═══════════════════════════
       4. PORTFOLIO — Stagger grid reveal
       ═══════════════════════════ */
    const portfolioItems = gsap.utils.toArray('.portfolio__item');

    if (portfolioItems.length) {
      portfolioItems.forEach(function (item) {
        item.classList.remove('gs-reveal');
      });

      gsap.from(portfolioItems, {
        scrollTrigger: {
          trigger: '.portfolio__grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 50,
        scale: 0.95,
        duration: 0.8,
        stagger: {
          amount: 0.6,
          from: 'start'
        },
        ease: 'power3.out'
      });
    }

    /* ═══════════════════════════
       5. REVIEWS — Section header fade
       ═══════════════════════════ */
    const reviewsHeader = document.querySelector('.reviews__header');

    if (reviewsHeader) {
      gsap.from(reviewsHeader.children, {
        scrollTrigger: {
          trigger: reviewsHeader,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }

    /* ═══════════════════════════
       6. FOOTER — CTA reveal + gold line
       ═══════════════════════════ */
    const footerCTA = document.querySelector('.footer__cta');

    if (footerCTA) {
      gsap.from(footerCTA.children, {
        scrollTrigger: {
          trigger: footerCTA,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }

    // Gold line draw
    const dividerLine = document.querySelector('.footer__divider-line');

    if (dividerLine) {
      ScrollTrigger.create({
        trigger: '.footer__divider',
        start: 'top 90%',
        onEnter: function () {
          dividerLine.classList.add('is-drawn');
        }
      });
    }

    // Footer info fade
    const footerCols = gsap.utils.toArray('.footer__col');

    if (footerCols.length) {
      gsap.from(footerCols, {
        scrollTrigger: {
          trigger: '.footer__info',
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out'
      });
    }

    /* ═══════════════════════════
       7. SECTION HEADERS — Universal fade
       ═══════════════════════════ */
    const sectionHeaders = gsap.utils.toArray('.services__header, .portfolio__header');

    sectionHeaders.forEach(function (header) {
      gsap.from(header.children, {
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 25,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out'
      });
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }
})();
