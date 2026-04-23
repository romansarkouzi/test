// Mobile menu
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
burger.addEventListener('click', () => navLinks.classList.toggle('open'));

// Close menu on link click
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Smooth header shrink on scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 40
    ? '0 4px 30px rgba(124,58,237,.2)'
    : 'none';
});

// Animate cards on scroll (IntersectionObserver)
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = e.target.classList.contains('featured')
        ? 'scale(1.04) translateY(0)'
        : 'translateY(0)';
    }
  }),
  { threshold: 0.15 }
);

document.querySelectorAll('.card, .price-card, .faq-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = el.classList.contains('featured')
    ? 'scale(1.04) translateY(30px)'
    : 'translateY(30px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});
