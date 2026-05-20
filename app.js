// Mobile menu
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );
}

// Header shadow on scroll
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 40
      ? '0 4px 30px rgba(124,58,237,.2)'
      : 'none';
  });
}

// Animate elements on scroll
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = e.target.classList.contains('featured')
        ? 'scale(1.04) translateY(0)'
        : 'translateY(0)';
    }
  }),
  { threshold: 0.1 }
);

document.querySelectorAll('.card, .price-card, .faq-item, .blog-card, .review-card, .blog-listing-card, .install-block, .contact-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = el.classList.contains('featured')
    ? 'scale(1.04) translateY(30px)'
    : 'translateY(30px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// Platform tab switcher (installation page)
const platformBtns = document.querySelectorAll('.platform-btn');
const installBlocks = document.querySelectorAll('.install-block');
if (platformBtns.length && installBlocks.length) {
  platformBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      platformBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      installBlocks.forEach(block => {
        block.style.display = (block.id === target || !target) ? 'block' : 'none';
      });
    });
  });
}

// Counter animation for hero stats
function animateCounter(el, target, suffix) {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current.toLocaleString('fr-FR') + suffix;
  }, 25);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target.querySelector('span');
      if (!el) return;
      const text = el.textContent;
      if (text.includes('20 000')) animateCounter(el, 20000, '+');
      else if (text.includes('3 4')) animateCounter(el, 3412, '');
      statsObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat').forEach(s => statsObserver.observe(s));

// Contact form submit (demo)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    btn.textContent = 'Message envoyé ✓';
    btn.style.background = '#25D366';
    setTimeout(() => {
      btn.textContent = 'Envoyer le message';
      btn.style.background = '';
      contactForm.reset();
    }, 3000);
  });
}
