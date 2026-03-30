// ═══════════════════════════════════════════════════════════════
// CATHERINE KAMAU PORTFOLIO — JAVASCRIPT
// ═══════════════════════════════════════════════════════════════

// ─── NAVBAR SCROLL EFFECT ─────────────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Add scrolled class to navbar
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active nav link
  updateActiveLink();
});

function updateActiveLink() {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
}

// ─── INTERSECTION OBSERVER FOR ANIMATIONS ──────────────────────
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe case content and images
document.querySelectorAll('.case-text, .case-image-small, .visual-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ─── SMOOTH SCROLL FOR ANCHOR LINKS ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── PARALLAX EFFECT ON HERO ──────────────────────────────────
const heroSection = document.querySelector('.hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight) {
      const scrollY = window.scrollY;
      heroSection.style.backgroundPosition = `0% ${scrollY * 0.5}px`;
    }
  });
}

// ─── LAZY LOAD IMAGES ──────────────────────────────────────────
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
  });
}

// ─── CONSOLE MESSAGE ──────────────────────────────────────────
console.log('%cCatherine Kamau', 'font-size: 20px; font-weight: bold; color: #1d9e75;');
console.log('%cSocial Media Manager & Content Strategist', 'font-size: 12px; color: #ef9f27;');
console.log('%cBuilt with strategy. Designed with purpose.', 'font-size: 11px; color: #999;');
