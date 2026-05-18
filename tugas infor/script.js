/* =============================================
   PORTOFOLIO — script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- NAVBAR scroll effect ---- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ---- HAMBURGER MENU (mobile) ---- */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Animate the three bars → X
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity   = '';
      });
    });
  });

  /* ---- ACTIVE NAV LINK on scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  function setActiveNav() {
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top <= 100) currentId = sec.id;
    });
    navItems.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', setActiveNav, { passive: true });

  /* ---- REVEAL ON SCROLL ---- */
  const revealEls = document.querySelectorAll('.reveal');

  function checkReveal() {
    const vh = window.innerHeight;
    revealEls.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh - 60) {
        // Stagger siblings inside same parent
        const siblings = el.parentElement.querySelectorAll('.reveal:not(.in-view)');
        let delay = 0;
        siblings.forEach(sib => {
          if (sib === el) {
            setTimeout(() => sib.classList.add('in-view'), delay);
          }
        });
        el.classList.add('in-view');

        // Animate skill bars when they appear
        const fills = el.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
          const pct = fill.dataset.pct || 0;
          fill.style.width = pct + '%';
        });
      }
    });
  }

  // Also trigger skill bars when their card reveals
  document.querySelectorAll('.skill-card').forEach(card => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector('.skill-fill');
          if (fill) {
            setTimeout(() => {
              fill.style.width = fill.dataset.pct + '%';
            }, 300);
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(card);
  });

  window.addEventListener('scroll', checkReveal, { passive: true });
  checkReveal(); // run once on load

  /* ---- STAGGERED reveal for grid items ---- */
  function staggerReveal(selector, baseDelay = 80) {
    const parent = document.querySelector(selector);
    if (!parent) return;
    const items = parent.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          items.forEach((item, i) => {
            setTimeout(() => item.classList.add('in-view'), i * baseDelay);
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.1 });
    observer.observe(parent);
  }

  staggerReveal('.prestasi-grid', 80);
  staggerReveal('.proyek-grid', 100);
  staggerReveal('.galeri-grid', 70);
  staggerReveal('.skill-cards', 90);

  /* ---- BACK TO TOP button ---- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 350);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- GALERI lightbox (simple) ---- */
  const galeriItems = document.querySelectorAll('.galeri-item');

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.innerHTML = `
    <div id="lightbox-inner">
      <img id="lightbox-img" src="" alt="Foto besar" />
      <p id="lightbox-caption"></p>
      <button id="lightbox-close" aria-label="Tutup">&times;</button>
    </div>
  `;
  Object.assign(overlay.style, {
    display: 'none',
    position: 'fixed',
    inset: '0',
    background: 'rgba(15,23,42,.92)',
    zIndex: '200',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(8px)',
    cursor: 'zoom-out',
    padding: '2rem',
  });

  const inner = overlay.querySelector('#lightbox-inner');
  Object.assign(inner.style, {
    position: 'relative',
    maxWidth: '820px',
    width: '100%',
    textAlign: 'center',
    cursor: 'default',
  });

  const lbImg = overlay.querySelector('#lightbox-img');
  Object.assign(lbImg.style, {
    width: '100%',
    borderRadius: '16px',
    boxShadow: '0 24px 80px rgba(0,0,0,.5)',
  });

  const lbCaption = overlay.querySelector('#lightbox-caption');
  Object.assign(lbCaption.style, {
    color: '#93c5fd',
    marginTop: '.75rem',
    fontSize: '.9rem',
    fontWeight: '500',
  });

  const lbClose = overlay.querySelector('#lightbox-close');
  Object.assign(lbClose.style, {
    position: 'absolute',
    top: '-20px',
    right: '-12px',
    background: 'none',
    border: 'none',
    color: '#fff',
    fontSize: '2rem',
    lineHeight: '1',
    cursor: 'pointer',
  });

  document.body.appendChild(overlay);

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbCaption.textContent = caption;
    overlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  galeriItems.forEach(item => {
    item.addEventListener('click', () => {
      const img     = item.querySelector('img');
      const caption = item.querySelector('.galeri-overlay span');
      if (img) openLightbox(img.src, caption ? caption.textContent : '');
    });
  });
  lbClose.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ---- SMOOTH SCROLL for all anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 72; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ---- TYPING EFFECT for hero name ---- */
  const heroName = document.querySelector('.hero-name');
  if (heroName) {
    const originalText = heroName.textContent.trim();
    heroName.textContent = '';
    let i = 0;
    function typeNext() {
      if (i <= originalText.length) {
        heroName.textContent = originalText.slice(0, i);
        i++;
        setTimeout(typeNext, 60);
      }
    }
    // Delay start until page load animation
    setTimeout(typeNext, 400);
  }

  /* ---- STATS COUNTER (bisa dipakai kalau mau tambah section statistik) ---- */
  function animateCounter(el, target, duration = 1200) {
    let start = 0;
    const step = timestamp => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }

  // Auto-detect elements with data-count
  document.querySelectorAll('[data-count]').forEach(el => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(el, +el.dataset.count);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(el);
  });

  console.log('%c✨ Portofolio loaded!', 'color:#1a73e8;font-weight:bold;font-size:14px;');
});