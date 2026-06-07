const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12 }
);

document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

// Mobile menu
const menuBtn = document.querySelector('.menu');
const mobileNav = document.getElementById('mobileNav');

function setExpanded(isExpanded){
  menuBtn?.setAttribute('aria-expanded', String(isExpanded));
  mobileNav?.setAttribute('aria-hidden', String(!isExpanded));
  mobileNav?.classList.toggle('is-open', isExpanded);
}

menuBtn?.addEventListener('click', () => {
  const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
  setExpanded(!isExpanded);
});

document.querySelectorAll('#mobileNav a').forEach((a) => {
  a.addEventListener('click', () => setExpanded(false));
});

// Smooth scroll (native-ish)
function smoothScrollTo(targetId){
  const el = document.querySelector(targetId);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    if (href.startsWith('#')) {
      const exists = document.querySelector(href);
      if (exists) {
        e.preventDefault();
        smoothScrollTo(href);
        setExpanded(false);
      }
    }
  });
});

// Copy link
const copyBtn = document.getElementById('copyLinkBtn');
copyBtn?.addEventListener('click', async () => {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    const old = copyBtn.textContent;
    copyBtn.textContent = 'Link tersalin ✓';
    setTimeout(() => (copyBtn.textContent = old), 1400);
  } catch (e) {
    // Fallback
    const ta = document.createElement('textarea');
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    const old = copyBtn.textContent;
    copyBtn.textContent = 'Link tersalin ✓';
    setTimeout(() => (copyBtn.textContent = old), 1400);
  }
});

// Copy maps link
const copyMapsBtn = document.getElementById('copyMapsBtn');
const openMapsBtn = document.getElementById('openMapsBtn');

copyMapsBtn?.addEventListener('click', async () => {
  const url = openMapsBtn?.getAttribute('href') || '';
  if (!url) return;

  try {
    await navigator.clipboard.writeText(url);
    const old = copyMapsBtn.textContent;
    copyMapsBtn.textContent = 'Link maps tersalin ✓';
    setTimeout(() => (copyMapsBtn.textContent = old), 1400);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    const old = copyMapsBtn.textContent;
    copyMapsBtn.textContent = 'Link maps tersalin ✓';
    setTimeout(() => (copyMapsBtn.textContent = old), 1400);
  }
});


