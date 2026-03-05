/* =============================================
   GLOVAL SA — main.js
   Funciones: modo día, cursor custom, scroll reveal,
              navbar sticky, menú móvil, form handler
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CURSOR CUSTOM ─────────────────────────── */
  const cursor     = document.querySelector('.cursor');
  const cursorRing = document.querySelector('.cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.transform     = `translate(${mouseX - 6}px, ${mouseY - 6}px)`;
  });

  // suave lag para el anillo
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // efecto sobre links/botones
  const hoverables = document.querySelectorAll('a, button, .service-card');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px) scale(1.8)`;
      cursorRing.style.borderColor = 'var(--amarillo)';
      cursorRing.style.transform   = `translate(${ringX - 16}px, ${ringY - 16}px) scale(1.4)`;
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px) scale(1)`;
      cursorRing.style.borderColor = 'var(--azul-rey)';
    });
  });


  /* ── MODO DÍA / NOCHE ──────────────────────── */
  const modeBtn  = document.getElementById('modeToggle');
  const modeIcon = document.getElementById('modeIcon');

  let isDayMode = false;

  // Detecta preferencia guardada
  if (localStorage.getItem('gloval-mode') === 'day') {
    isDayMode = true;
    document.body.classList.add('day-mode');
    modeIcon.textContent = '🌙';
  }

  modeBtn.addEventListener('click', () => {
    isDayMode = !isDayMode;
    document.body.classList.toggle('day-mode', isDayMode);
    modeIcon.textContent = isDayMode ? '🌙' : '☀';
    localStorage.setItem('gloval-mode', isDayMode ? 'day' : 'night');
  });


  /* ── NAVBAR: activo al scroll ──────────────── */
  const navbar = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.style.boxShadow = '0 4px 32px rgba(0,0,0,0.5)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    // resalta link activo
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.remove('active-link');
      if (a.getAttribute('href') === `#${current}`) a.classList.add('active-link');
    });
  });


  /* ── MENÚ HAMBURGUESA ──────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // cierra al hacer clic en link
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* ── SCROLL REVEAL ─────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));


  /* ── CONTADOR ANIMADO (stats hero) ────────── */
  function animateCounter(el, end, suffix = '') {
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { start = end; clearInterval(timer); }
      el.textContent = start.toLocaleString() + suffix;
    }, 16);
  }

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-num[data-val]').forEach(el => {
          const val = parseInt(el.dataset.val);
          const sfx = el.dataset.suffix || '';
          animateCounter(el, val, sfx);
        });
        statsObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);


  /* ── FORMULARIO DE CONTACTO ─────────────────── */
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const btn = form.querySelector('.btn-submit');
      btn.textContent = 'ENVIANDO...';
      btn.style.opacity = '0.7';

      // simula envío
      setTimeout(() => {
        btn.textContent = '✓ ENVIADO';
        btn.style.background = 'linear-gradient(135deg, #1a6c2a, #22a83a)';
        successMsg.style.display = 'block';
        form.reset();

        setTimeout(() => {
          btn.textContent = 'ENVIAR MENSAJE';
          btn.style.background = '';
          btn.style.opacity = '';
          successMsg.style.display = 'none';
        }, 4000);
      }, 1400);
    });
  }


  /* ── EFECTO GLITCH en título hero ───────────── */
  const glitchEl = document.querySelector('.hero-title');
  if (glitchEl) {
    setInterval(() => {
      glitchEl.classList.add('glitch-active');
      setTimeout(() => glitchEl.classList.remove('glitch-active'), 200);
    }, 5000);
  }


  /* ── PARTÍCULAS FLOTANTES en hero ──────────── */
  const hero = document.getElementById('inicio');
  if (hero) {
    for (let i = 0; i < 18; i++) {
      const dot = document.createElement('div');
      const size = Math.random() * 3 + 1;
      dot.style.cssText = `
        position:absolute;
        width:${size}px; height:${size}px;
        background:${Math.random() > 0.5 ? 'rgba(245,196,0,0.5)' : 'rgba(46,87,232,0.5)'};
        border-radius:50%;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        animation: floatDot ${6 + Math.random() * 8}s ease-in-out infinite;
        animation-delay:${Math.random() * 5}s;
        pointer-events:none; z-index:1;
      `;
      hero.appendChild(dot);
    }

    // inyecta keyframes si no existen
    if (!document.querySelector('#floatDotKF')) {
      const style = document.createElement('style');
      style.id = 'floatDotKF';
      style.textContent = `
        @keyframes floatDot {
          0%,100% { transform: translateY(0) scale(1); opacity:0.4; }
          50%      { transform: translateY(-40px) scale(1.4); opacity:0.9; }
        }
        @keyframes glitchAnim {
          0%  { text-shadow: 2px 0 var(--azul-claro), -2px 0 var(--amarillo); }
          20% { text-shadow: -3px 0 var(--azul-claro), 3px 0 var(--amarillo); }
          40% { text-shadow: 2px 2px var(--azul-rey); }
          60% { text-shadow: -2px -2px var(--amarillo); }
          100%{ text-shadow: none; }
        }
        .glitch-active { animation: glitchAnim 0.2s steps(2) both; }
        .active-link { color: var(--amarillo) !important; }
        .active-link::after { width: 100% !important; }
      `;
      document.head.appendChild(style);
    }
  }

});
