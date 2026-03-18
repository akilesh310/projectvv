/* ============================================================
   SHARED JS UTILITIES – Tourism Platform
   ============================================================ */

// ── NAVBAR SCROLL EFFECT ─────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // Mobile hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileNavClose');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
    mobileClose && mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
  }

  // Active nav link
  const links = document.querySelectorAll('.nav-links a, .mobile-nav a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Intersection Observer for fade-in elements
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.fade-in, .fade-in-left, .slide-up').forEach(el => observer.observe(el));

  // Stagger children with delay
  document.querySelectorAll('[data-stagger]').forEach(parent => {
    parent.querySelectorAll(':scope > *').forEach((child, i) => {
      child.style.transitionDelay = `${i * 80}ms`;
    });
  });

  initParticles();
  initStars();
  initToast();
});

// ── PARTICLES ────────────────────────────────────────────
function initParticles() {
  document.querySelectorAll('.bg-particles').forEach(container => {
    const count = parseInt(container.dataset.count || 20);
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 4 + 1;
      const colors = ['rgba(79,142,247,0.6)', 'rgba(139,92,246,0.6)', 'rgba(249,115,22,0.4)', 'rgba(255,255,255,0.3)'];
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        animation-duration:${Math.random() * 15 + 10}s;
        animation-delay:-${Math.random() * 15}s;
        background:${colors[Math.floor(Math.random() * colors.length)]};
      `;
      container.appendChild(p);
    }
  });
}

// ── STAR FIELD ───────────────────────────────────────────
function initStars() {
  document.querySelectorAll('.stars-bg').forEach(container => {
    const count = parseInt(container.dataset.count || 80);
    for (let i = 0; i < count; i++) {
      const s = document.createElement('div');
      s.classList.add('star');
      const size = Math.random() * 2 + 0.5;
      s.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        animation-duration:${Math.random() * 4 + 2}s;
        animation-delay:-${Math.random() * 4}s;
      `;
      container.appendChild(s);
    }
  });
}

// ── COUNTER ANIMATION ────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const update = (time) => {
    const progress = Math.min((time - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target, parseInt(entry.target.dataset.counter));
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}
document.addEventListener('DOMContentLoaded', initCounters);

// ── TOAST NOTIFICATION ───────────────────────────────────
let toastContainer;
function initToast() {
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  document.body.appendChild(toastContainer);
}

function showToast(message, type = 'success', icon = null) {
  if (!toastContainer) return;
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span>${icon || icons[type]}</span><span>${message}</span>`;
  toastContainer.appendChild(t);
  setTimeout(() => t.remove(), 3600);
}

// ── SMOOTH HOVER TILT ────────────────────────────────────
function initTilt(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

// ── LIKE / WISHLIST ──────────────────────────────────────
document.addEventListener('click', e => {
  if (e.target.closest('.dest-card-fav')) {
    const btn = e.target.closest('.dest-card-fav');
    btn.classList.toggle('liked');
    showToast(btn.classList.contains('liked') ? 'Added to wishlist ❤️' : 'Removed from wishlist', 
              btn.classList.contains('liked') ? 'success' : 'info');
  }
});

// ── RIPPLE EFFECT ─────────────────────────────────────── 
document.addEventListener('click', e => {
  const btn = e.target.closest('.btn');
  if (!btn) return;
  const ripple = document.createElement('span');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.cssText = `
    position:absolute; width:${size}px; height:${size}px;
    border-radius:50%; background:rgba(255,255,255,0.25);
    transform:scale(0); animation:ripple-anim 0.6s ease-out forwards;
    left:${e.clientX - rect.left - size/2}px; top:${e.clientY - rect.top - size/2}px;
    pointer-events:none;
  `;
  btn.style.position = 'relative'; btn.style.overflow = 'hidden';
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 700);
});

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = '@keyframes ripple-anim { to { transform: scale(2.5); opacity: 0; } }';
document.head.appendChild(style);

// ── NAVBAR HTML GENERATOR ────────────────────────────────
function renderNavbar(active = '') {
  return `
  <nav id="navbar">
    <div class="container"><div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <div class="logo-icon">✈️</div>
        <span>Fire<span class="text-gradient">Voyage</span></span>
      </a>
      <div class="nav-links">
        <a href="index.html" ${active==='home'?'class="active"':''}>Home</a>
        <a href="explore.html" ${active==='explore'?'class="active"':''}>Explore</a>
        <a href="planner.html" ${active==='planner'?'class="active"':''}>Trip Planner</a>
        <a href="assistant.html" ${active==='assistant'?'class="active"':''}>AI Assistant</a>
        <a href="assistance.html" ${active==='assistance'?'class="active"':''}>Emergency</a>
        <a href="bookings.html" ${active==='bookings'?'class="active"':''}>Bookings</a>
      </div>
      <div class="nav-actions">
        <a href="login.html" class="btn btn-ghost" style="display:inline-flex">Login</a>
        <a href="signup.html" class="btn btn-primary" style="display:inline-flex">Get Started</a>
      </div>
      <div class="nav-hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </div>
    </div></div>
  </nav>
  <div class="mobile-nav" id="mobileNav">
    <div class="mobile-nav-close" id="mobileNavClose">✕</div>
    <a href="index.html">Home</a>
    <a href="explore.html">Explore</a>
    <a href="planner.html">Trip Planner</a>
    <a href="assistant.html">AI Assistant</a>
    <a href="assistance.html">Emergency</a>
    <a href="bookings.html">Bookings</a>
    <a href="login.html">Login</a>
    <a href="signup.html"><button class="btn btn-primary">Get Started</button></a>
  </div>`;
}

// ── FOOTER HTML GENERATOR ────────────────────────────────
function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="nav-logo">
            <div class="logo-icon">✈️</div>
            <span>Fire<span class="text-gradient">Voyage</span></span>
          </div>
          <p>Your ultimate travel companion. Discover breathtaking destinations, plan seamless itineraries, and travel with confidence.</p>
          <div class="social-links" style="margin-top:20px">
            <a href="#" class="social-link">𝕏</a>
            <a href="#" class="social-link">f</a>
            <a href="#" class="social-link">in</a>
            <a href="#" class="social-link">📷</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <a href="explore.html">Destinations</a>
          <a href="explore.html">Top Beaches</a>
          <a href="explore.html">Hidden Gems</a>
          <a href="explore.html">Adventure Trips</a>
          <a href="explore.html">Cultural Tours</a>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <a href="planner.html">Trip Planner</a>
          <a href="assistant.html">AI Assistant</a>
          <a href="bookings.html">Bookings</a>
          <a href="assistance.html">Emergency Help</a>
          <a href="dashboard.html">Dashboard</a>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Press</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 FireVoyage. All rights reserved. Made with ❤️ for travelers.</p>
        <div class="social-links">
          <span style="color:var(--clr-muted);font-size:0.85rem">🌍 English (US)</span>
        </div>
      </div>
    </div>
  </footer>`;
}

// Inject navbar & footer if placeholders exist
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.outerHTML = renderNavbar(navPlaceholder.dataset.active);
  if (footerPlaceholder) footerPlaceholder.outerHTML = renderFooter();
});
