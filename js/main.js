// ============================================
// Mobile Nav Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.navbar__toggle');
  const links = document.querySelector('.navbar__links');
  
  if (toggle && links) {
    // Set initial ARIA state
    toggle.setAttribute('aria-expanded', 'false');

    toggle.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = links.classList.toggle('open');
      toggle.classList.toggle('open');
      // Update ARIA state for screen readers
      toggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Close nav on link click (mobile)
  const navLinks = document.querySelectorAll('.navbar__links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (window.innerWidth <= 768) {
        links.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close nav on outside click
  document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
      const nav = document.querySelector('.navbar__inner');
      if (nav && !nav.contains(e.target)) {
        links.classList.remove('open');
        toggle.classList.remove('open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Scroll Reveal (Intersection Observer)
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
  }
});