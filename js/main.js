/**
 * main.js
 * Saytning umumiy mantiqiy qismi (Header skroll, Mobil menyu, Tablar)
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initTabs();
  updateGlobalCartCount();
});

function updateGlobalCartCount() {
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('hulkaroy_cart')) || [];
  } catch (e) {
    cart = [];
  }
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const cartElements = document.querySelectorAll('[aria-label="Savat"], [aria-label="Savatcha"]');
  cartElements.forEach(el => {
    el.textContent = `Savat (${totalQty})`;
  });
}

function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initMobileMenu() {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menuClose = document.querySelector('[data-menu-close]');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!mobileMenu) return;

  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  if (menuToggle) menuToggle.addEventListener('click', openMenu);
  if (menuClose) menuClose.addEventListener('click', closeMenu);

  // Mobil menyudagi havolalarni bosganda menyuni yopish
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

function initTabs() {
  const tabButtons = document.querySelectorAll('[data-tab-category]');
  const productItems = document.querySelectorAll('[data-category]');

  if (!tabButtons.length || !productItems.length) return;

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const selectedCategory = btn.getAttribute('data-tab-category');

      productItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}
