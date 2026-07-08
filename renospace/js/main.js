/* ============================================================
   RENOSPACE — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Loading Screen ---- */
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1800);
  }
  document.body.style.overflow = 'hidden';

  /* ---- Scroll Progress ---- */
  const progressBar = document.getElementById('scroll-progress');
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ---- Navbar ---- */
  const navbar = document.getElementById('navbar');
  function updateNav() {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ---- Dark Mode ---- */
  const darkToggle = document.getElementById('dark-toggle');
  const savedTheme = localStorage.getItem('rs-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateDarkIcon(savedTheme);

  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('rs-theme', next);
      updateDarkIcon(next);
    });
  }

  function updateDarkIcon(theme) {
    if (!darkToggle) return;
    darkToggle.innerHTML = theme === 'dark'
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  /* ---- Mobile Nav ---- */
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const mobileOverlay = document.getElementById('nav-mobile-overlay');

  function openMobileNav() {
    hamburger?.classList.add('open');
    mobileNav?.classList.add('open');
    mobileOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    hamburger?.classList.remove('open');
    mobileNav?.classList.remove('open');
    mobileOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });
  mobileOverlay?.addEventListener('click', closeMobileNav);

  /* ---- Scroll-to-top ---- */
  const scrollTopBtn = document.getElementById('scroll-top');
  window.addEventListener('scroll', () => {
    scrollTopBtn?.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Intersection Observer (Animate on Scroll) ---- */
  const animatedEls = document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right');
  const observerOpts = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOpts);
  animatedEls.forEach(el => observer.observe(el));

  /* ---- Animated Counters ---- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  /* ---- Testimonials Carousel ---- */
  const track = document.getElementById('testimonials-inner');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');
  let testiIndex = 0;
  let testiTotal = 0;

  function initTestimonials() {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    testiTotal = cards.length;
    // Determine visible cards
    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = 24;
    updateTestimonials();
  }

  function updateTestimonials() {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    if (!cards.length) return;
    const cardFullWidth = cards[0].offsetWidth + 24;
    track.style.transform = `translateX(-${testiIndex * cardFullWidth}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === testiIndex));
  }

  prevBtn?.addEventListener('click', () => {
    testiIndex = Math.max(0, testiIndex - 1);
    updateTestimonials();
  });

  nextBtn?.addEventListener('click', () => {
    const cards = track?.querySelectorAll('.testimonial-card');
    const maxIdx = cards ? Math.max(0, cards.length - getVisibleCards()) : 0;
    testiIndex = Math.min(maxIdx, testiIndex + 1);
    updateTestimonials();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      testiIndex = i;
      updateTestimonials();
    });
  });

  function getVisibleCards() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  window.addEventListener('resize', () => {
    testiIndex = 0;
    updateTestimonials();
  });

  setTimeout(initTestimonials, 100);

  // Auto-slide testimonials
  setInterval(() => {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    const maxIdx = Math.max(0, cards.length - getVisibleCards());
    testiIndex = testiIndex >= maxIdx ? 0 : testiIndex + 1;
    updateTestimonials();
  }, 5000);

  /* ---- Portfolio Filter ---- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-cat]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cat = card.getAttribute('data-cat');
        const show = filter === 'all' || cat === filter;
        card.style.opacity = show ? '1' : '0.25';
        card.style.transform = show ? 'scale(1)' : 'scale(0.96)';
        card.style.pointerEvents = show ? 'auto' : 'none';
      });
    });
  });

  /* ---- Before & After Slider ---- */
  const baContainer = document.querySelector('.before-after-container');
  if (baContainer) {
    const baDivider = baContainer.querySelector('.ba-divider');
    const baHandle = baContainer.querySelector('.ba-handle');
    const baAfter = baContainer.querySelector('.ba-after');
    let isDragging = false;

    function setPosition(clientX) {
      const rect = baContainer.getBoundingClientRect();
      let pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
      if (baDivider) baDivider.style.left = pct + '%';
      if (baHandle) baHandle.style.left = pct + '%';
      if (baAfter) baAfter.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    }

    baContainer.addEventListener('mousedown', (e) => { isDragging = true; setPosition(e.clientX); });
    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('mousemove', (e) => { if (isDragging) setPosition(e.clientX); });

    baContainer.addEventListener('touchstart', (e) => { isDragging = true; setPosition(e.touches[0].clientX); });
    window.addEventListener('touchend', () => isDragging = false);
    window.addEventListener('touchmove', (e) => { if (isDragging) setPosition(e.touches[0].clientX); });
  }

  /* ---- FAQ Accordion ---- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const q = item.querySelector('.faq-question');
    const a = item.querySelector('.faq-answer');
    q?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---- Form Submission ---- */
  const forms = document.querySelectorAll('form[data-form]');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const original = btn.innerHTML;
      btn.innerHTML = '<span>Sending...</span>';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<span>✓ Message Sent!</span>';
        form.reset();
        setTimeout(() => {
          btn.innerHTML = original;
          btn.disabled = false;
        }, 3000);
      }, 1200);
    });
  });

  /* ---- Smooth anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---- Active nav link ---- */
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

});
