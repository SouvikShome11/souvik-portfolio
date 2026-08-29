// ============ Mobile nav toggle ============
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ============ Footer year ============
document.getElementById('year').textContent = new Date().getFullYear();

// ============ Terminal typewriter ============
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const terminalLines = [
  { text: '$ playwright test --project=souvik-shome', cls: 't-cmd', pause: 400 },
  { text: '', cls: '', pause: 150 },
  { text: 'Running 4 suites using 3 workers', cls: 't-dim', pause: 300 },
  { text: '', cls: '', pause: 150 },
  { text: '  ✓ work-experience.spec.ts', cls: 't-pass', pause: 200, suffix: '  (8y)' },
  { text: '  ✓ automation-frameworks.spec.ts', cls: 't-pass', pause: 200, suffix: '  (12+ tools)' },
  { text: '  ✓ production-defects.spec.ts', cls: 't-pass', pause: 200, suffix: '  (<5 post-GA)' },
  { text: '  ✓ domains-covered.spec.ts', cls: 't-pass', pause: 200, suffix: '  (5 industries)' },
  { text: '', cls: '', pause: 250 },
  { text: '  4 passed (8.2s)', cls: 't-white', pause: 500 },
  { text: '', cls: '', pause: 200 },
  { text: '$ echo $STATUS', cls: 't-cmd', pause: 350 },
  { text: 'ready to ship.', cls: 't-amber', pause: 0 },
];

const terminalBody = document.getElementById('terminalBody');

function typeLine(lineObj, container, onDone) {
  const span = document.createElement('span');
  if (lineObj.cls) span.className = lineObj.cls;
  container.appendChild(span);

  const text = lineObj.text;
  let i = 0;

  if (prefersReducedMotion || text === '') {
    span.textContent = text;
    if (lineObj.suffix) {
      const suf = document.createElement('span');
      suf.className = 't-dim';
      suf.textContent = lineObj.suffix;
      container.appendChild(suf);
    }
    container.appendChild(document.createTextNode('\n'));
    onDone();
    return;
  }

  const speed = lineObj.cls === 't-cmd' ? 32 : 14;

  (function step() {
    if (i < text.length) {
      span.textContent += text[i];
      i++;
      setTimeout(step, speed);
    } else {
      if (lineObj.suffix) {
        const suf = document.createElement('span');
        suf.className = 't-dim';
        suf.textContent = lineObj.suffix;
        container.appendChild(suf);
      }
      container.appendChild(document.createTextNode('\n'));
      onDone();
    }
  })();
}

function runTerminal() {
  terminalBody.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';

  let idx = 0;
  function next() {
    if (idx >= terminalLines.length) {
      terminalBody.appendChild(cursor);
      return;
    }
    const line = terminalLines[idx];
    idx++;
    setTimeout(() => typeLine(line, terminalBody, next), line.pause || 0);
  }
  next();
}

// Kick off terminal animation once hero is in view (or immediately on load)
if ('IntersectionObserver' in window) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runTerminal();
        heroObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });
  const heroTerminal = document.querySelector('.hero-terminal');
  if (heroTerminal) heroObserver.observe(heroTerminal);
  else runTerminal();
} else {
  runTerminal();
}

// ============ Scroll reveal ============
const revealTargets = document.querySelectorAll(
  '.spec-block, .skill-card, .domain-card, .about-grid, .contact-cards'
);
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}
