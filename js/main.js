// Sticky nav
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// Mobile nav toggle
function toggleMobileNav() {
  const m = document.getElementById('mobileNav');
  if (m) m.classList.toggle('open');
}

// Close mobile nav on link click
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('#mobileNav a').forEach(a => {
    a.addEventListener('click', () => {
      document.getElementById('mobileNav')?.classList.remove('open');
    });
  });

  // Fade-in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, #mobileNav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  // Contact form submit
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      form.innerHTML = '<div style="text-align:center;padding:3rem 1rem"><div style="font-size:2.5rem;margin-bottom:1rem">✓</div><h3 style="font-size:1.25rem;font-weight:700;color:#1C2B3A;margin-bottom:0.5rem">Message Received</h3><p style="color:#6B6662;font-size:14px">Thank you for reaching out. A member of our team will be in touch within two business days.</p></div>';
    });
  }
});
