// ===================================================================
// PORTFOLIO — Bonberry
// Comportements : onglet actif au scroll, menu mobile, année du footer
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
  
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', isOpen);
      });
    }
  
    document.querySelectorAll('[data-tab]').forEach(link => {
      link.addEventListener('click', () => {
        if (mobileMenu) mobileMenu.classList.remove('is-open');
      });
    });
  
    const sections = document.querySelectorAll('main section[id]');
    const tabs = document.querySelectorAll('.tabbar .tab');
  
    const setActiveTab = (id) => {
      tabs.forEach(tab => {
        const isMatch = tab.getAttribute('href') === `#${id}`;
        tab.classList.toggle('is-active', isMatch);
      });
    };
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    }, {
      rootMargin: '-40% 0px -50% 0px',
      threshold: 0
    });
  
    sections.forEach(section => observer.observe(section));
  
  });