(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = [...document.querySelectorAll('.nav-link')];
  const backToTop = document.getElementById('back-to-top');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Use saved preference when present; otherwise follow the operating-system theme.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('rahul-portfolio-theme'); } catch (_) {}
  const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  setTheme(savedTheme || systemTheme);

  function setTheme(theme) {
    root.dataset.theme = theme;
    const isLight = theme === 'light';
    themeIcon.textContent = isLight ? '☾' : '☼';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', isLight ? '#f5f5f2' : '#17191c');
  }

  themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    try { localStorage.setItem('rahul-portfolio-theme', nextTheme); } catch (_) {}
  });

  function closeMenu() {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
  }
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    navLinks.classList.toggle('open', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
  });
  navItems.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  // Lightweight typewriter effect.
  const roleNode = document.getElementById('typed-role');
  const roles = ['AWS Cloud Engineer', 'DevOps Engineer', 'Cloud Infrastructure Enthusiast'];
  if (!reducedMotion) {
    let roleIndex = 0, charIndex = roles[0].length, deleting = false;
    function typeRole() {
      const current = roles[roleIndex];
      roleNode.textContent = current.slice(0, charIndex);
      let delay = deleting ? 45 : 80;
      if (!deleting && charIndex === current.length) { deleting = true; delay = 1450; }
      else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 300; }
      else { charIndex += deleting ? -1 : 1; }
      window.setTimeout(typeRole, delay);
    }
    window.setTimeout(() => { deleting = true; typeRole(); }, 1600);
  }

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('in-view'));
  }

  // Update the active navigation item and back-to-top control while scrolling.
  const sections = [...document.querySelectorAll('main section[id]')];
  function updateOnScroll() {
    backToTop.classList.toggle('visible', window.scrollY > 550);
    let current = 'home';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    navItems.forEach(link => {
      const active = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

  document.getElementById('year').textContent = new Date().getFullYear();
})();