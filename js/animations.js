/**
 * animations.js
 * GSAP va ScrollTrigger yordamida "sokin hashamat" harakatlari
 */

document.addEventListener('DOMContentLoaded', () => {
  // prefers-reduced-motion tekshiruvi: foydalanuvchi animatsiyani cheklagan boʻlsa, ishga tushirmaslik
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof gsap === 'undefined') return;

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  initHeroAnimation();
  initScrollReveals();
  initFooterAnimation();
});

// 1. Hero Imzo Harakati
function initHeroAnimation() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const bgImg = hero.querySelector('.hero-bg-img');
  const eyebrow = hero.querySelector('.hero-eyebrow');
  const title = hero.querySelector('.hero-title');
  const desc = hero.querySelector('.hero-desc');
  const cta = hero.querySelector('.hero-cta');

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // Rasmning sekin zoom-out harakati
  if (bgImg) {
    gsap.fromTo(bgImg, 
      { scale: 1.08, opacity: 0.8 }, 
      { scale: 1, opacity: 1, duration: 1.8, ease: 'power2.out' }
    );
  }

  // Matnlarning navbat bilan silliq koʻtarilishi
  tl.fromTo(eyebrow, 
    { opacity: 0, y: 20 }, 
    { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
  )
  .fromTo(title, 
    { opacity: 0, y: 35 }, 
    { opacity: 1, y: 0, duration: 1.0 }, 
    '-=0.5'
  )
  .fromTo(desc, 
    { opacity: 0, y: 20 }, 
    { opacity: 1, y: 0, duration: 0.8 }, 
    '-=0.6'
  )
  .fromTo(cta, 
    { opacity: 0, y: 15 }, 
    { opacity: 1, y: 0, duration: 0.8 }, 
    '-=0.6'
  );
}

// 2. Skroll Reveal (Boʻlimlar va Mahsulotlar)
function initScrollReveals() {
  if (typeof ScrollTrigger === 'undefined') return;

  // Boʻlim sarlavhalari
  const sectionHeaders = document.querySelectorAll('.section-header, .static-header');
  sectionHeaders.forEach(header => {
    gsap.fromTo(header,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Mahsulotlar qatori (stagger reveal)
  const productGrids = document.querySelectorAll('.products-grid');
  productGrids.forEach(grid => {
    const items = grid.querySelectorAll('.product-item');
    if (!items.length) return;

    gsap.fromTo(items,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Kolleksiyalar kartalari
  const collectionCards = document.querySelectorAll('.collection-card');
  if (collectionCards.length) {
    gsap.fromTo(collectionCards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.18,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.collections-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // Manifest iqtibosi
  const manifestQuote = document.querySelector('.manifest-quote');
  if (manifestQuote) {
    gsap.fromTo(manifestQuote,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifest-section',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }
}

// 3. Footer Gigant Wordmark Imzo Harakati
function initFooterAnimation() {
  if (typeof ScrollTrigger === 'undefined') return;

  const footerWordmark = document.querySelector('.footer-big-wordmark');
  if (!footerWordmark) return;

  gsap.fromTo(footerWordmark,
    { opacity: 0, y: 40, letterSpacing: '0.05em' },
    {
      opacity: 1,
      y: 0,
      letterSpacing: '0.12em',
      duration: 1.4,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.site-footer',
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    }
  );
}
