// Theme toggle with persistence
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.classList.toggle('light', savedTheme === 'light');
themeToggle?.addEventListener('click', () => {
  const isLight = root.classList.toggle('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Typewriter effect
const typeEl = document.getElementById('typewriter');
const roles = [
  'Copywriter',
  'Data Entry Specialist',
  'Data Analyst'
];
let idx = 0, pos = 0, erasing = false;
function typeLoop() {
  const word = roles[idx];
  if (!erasing) {
    typeEl.textContent = word.slice(0, ++pos);
    if (pos === word.length) { erasing = true; setTimeout(typeLoop, 1100); return; }
  } else {
    typeEl.textContent = word.slice(0, --pos);
    if (pos === 0) { erasing = false; idx = (idx + 1) % roles.length; }
  }
  setTimeout(typeLoop, erasing ? 50 : 80);
}
if (typeEl) typeLoop();

// Animate skill bars on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar span').forEach(span => {
        const level = span.getAttribute('data-level');
        requestAnimationFrame(() => span.style.width = level + '%');
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));

// Portfolio filter
const filterButtons = document.querySelectorAll('.filter');
const gridItems = document.querySelectorAll('#portfolioGrid .item');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    gridItems.forEach(item => {
      const show = filter === 'all' || item.classList.contains(filter);
      item.style.display = show ? '' : 'none';
    });
  });
});

// Testimonials simple slider
const tItems = document.querySelectorAll('.t-item');
let tIdx = 0;
function setSlide(i) {
  tItems[tIdx].classList.remove('active');
  tIdx = (i + tItems.length) % tItems.length;
  tItems[tIdx].classList.add('active');
}
document.querySelector('.t-prev')?.addEventListener('click', () => setSlide(tIdx - 1));
document.querySelector('.t-next')?.addEventListener('click', () => setSlide(tIdx + 1));
setInterval(() => setSlide(tIdx + 1), 6000);

// Contact form client-side validation and UX
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Sending...';
  const data = new FormData(form);
  try {
    const res = await fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
    if (res.ok) {
      statusEl.textContent = 'Thanks! I will get back to you shortly.';
      form.reset();
    } else {
      statusEl.textContent = 'There was an issue. Please email me directly.';
    }
  } catch {
    statusEl.textContent = 'Network error. Please try again.';
  }
});