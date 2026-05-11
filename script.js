// ===========================
// NAVBAR SCROLL
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // Animate hamburger → X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ===========================
// SCROLL ANIMATIONS
// ===========================
const fadeEls = document.querySelectorAll('.fade-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        setTimeout(() => bar.style.width = w + '%', 100);
      });
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

// Also handle skill bars that might already be in view
window.addEventListener('load', () => {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const rect = bar.closest('.skill-card')?.getBoundingClientRect();
    if (rect && rect.top < window.innerHeight) {
      const w = bar.getAttribute('data-width');
      setTimeout(() => bar.style.width = w + '%', 300);
    }
  });
});

// ===========================
// ACTIVE NAV LINK
// ===========================
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navItems.forEach(link => {
    link.style.color = '';
    link.style.background = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--accent)';
      link.style.background = 'rgba(200,129,74,.08)';
    }
  });
});

// ===========================
// CONTACT FORM
// ===========================
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'جاري الإرسال...';
  btn.disabled = true;

  setTimeout(() => {
    form.reset();
    success.classList.add('show');
    btn.innerHTML = 'إرسال الرسالة <i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1200);
}

// ===========================
// SMOOTH SCROLL OFFSET
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  });
});

// ===========================
// PORTFOLIO CARDS STAGGER
// ===========================
const portfolioCards = document.querySelectorAll('.portfolio-card');
portfolioCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

const fieldCards = document.querySelectorAll('.field-card');
fieldCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.06}s`;
});
