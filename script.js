/* ===========================
   Kopi Nusantara – script.js
=========================== */

// ── Navbar scroll effect ────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Hamburger menu ──────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const navLinks   = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', isOpen);

  // Animate hamburger → X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.cssText = 'transform:rotate(45deg) translate(5px,5px)';
    spans[1].style.cssText = 'opacity:0';
    spans[2].style.cssText = 'transform:rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => (s.style.cssText = ''));
  }
});

// Close menu on nav-link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => (s.style.cssText = ''));
  });
});

// ── AOS (scroll-reveal) ─────────────────────────────────
function initAOS() {
  const elements  = document.querySelectorAll('[data-aos]');
  const observer  = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger sibling cards
          const delay = entry.target.closest('.menu-grid, .testi-grid, .stats-grid')
            ? [...entry.target.parentElement.children].indexOf(entry.target) * 100
            : 0;
          setTimeout(() => {
            entry.target.classList.add('aos-visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  elements.forEach(el => observer.observe(el));
}

initAOS();

// ── Animated counter ────────────────────────────────────
function animateCounter(el) {
  const target   = +el.dataset.target;
  const duration = 1800;
  const step     = target / (duration / 16);
  let   current  = 0;

  const tick = () => {
    current += step;
    if (current < target) {
      el.textContent = Math.floor(current).toLocaleString('id-ID');
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString('id-ID') + (target >= 100 ? '+' : '');
    }
  };
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(c => counterObserver.observe(c));

// ── Menu filter ─────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // active state
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    menuCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);

      // re-trigger hover animation after filter
      if (match) {
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = '';
        });
      }
    });
  });
});

// ── Order button toast ───────────────────────────────────
const toast = document.getElementById('toast');
let   toastTimer;

function showToast(msg) {
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

document.querySelectorAll('.btn-order').forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.closest('.menu-card').querySelector('h3').textContent;
    showToast(`✓ "${name}" ditambahkan ke pesanan!`);

    // Button feedback
    btn.textContent = '✓ Ditambahkan';
    btn.style.background = 'linear-gradient(135deg, #2e7d32, #43a047)';
    setTimeout(() => {
      btn.textContent = '+ Pesan';
      btn.style.background = '';
    }, 2000);
  });
});

// ── Contact form ─────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Mengirim...';
  btn.disabled    = true;

  // Simulate async send
  setTimeout(() => {
    formSuccess.style.display = 'block';
    contactForm.reset();
    btn.textContent = 'Kirim Pesan →';
    btn.disabled    = false;

    showToast('✓ Pesan berhasil dikirim!');

    setTimeout(() => (formSuccess.style.display = 'none'), 6000);
  }, 1400);
});

// ── Smooth active nav link highlight ────────────────────
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}`
      ? 'var(--gold)'
      : '';
  });
}, { passive: true });
