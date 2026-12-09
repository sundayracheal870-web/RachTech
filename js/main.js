// ===== RACHTECH STUDIO — SHARED JS =====

// Sticky nav
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));
}

// Mobile menu
const toggle = document.getElementById('mobileToggle');
const menu = document.getElementById('mobileMenu');
const closeBtn = document.getElementById('mobileClose');
if (toggle && menu && closeBtn) {
  toggle.addEventListener('click', () => { menu.classList.add('open'); toggle.setAttribute('aria-expanded','true'); });
  closeBtn.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); });
  document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
}

// Scroll reveal (IntersectionObserver)
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(r => obs.observe(r));
}

// Active nav link highlight
function setActiveNav() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const fileName = path.split('/').pop() || 'index';
  document.querySelectorAll('[data-nav]').forEach(link => {
    const href = link.getAttribute('href');
    const linkFile = href.replace('.html','').replace('./','').replace('/','') || 'index';
    link.classList.toggle('active', linkFile === fileName || (fileName === 'index' && linkFile === 'index'));
  });
}
setActiveNav();

// Portfolio filter
const filterTabs = document.querySelectorAll('.filter-tab');
const portfolioCards = document.querySelectorAll('.portfolio-card');
if (filterTabs.length) {
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected','true');
      const filter = tab.getAttribute('data-filter');
      portfolioCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// Portfolio lightbox
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');
if (lightbox) {
  document.querySelectorAll('.overlay-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.portfolio-card');
      document.getElementById('lightboxName').textContent = card.dataset.name;
      document.getElementById('lightboxIndustry').textContent = card.dataset.industry;
      document.getElementById('lightboxDesc').textContent = card.dataset.desc;
      const img = document.getElementById('lightboxImage');
      img.innerHTML = '<img src="' + card.dataset.img + '" alt="' + card.dataset.name + '" style="width:100%;aspect-ratio:16/9;object-fit:cover">';
      const badges = card.dataset.tools.split(',');
      document.getElementById('lightboxBadges').innerHTML = badges.map(b => '<span class="lightbox-badge">' + b.trim() + '</span>').join('');
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });
}
function closeLightbox() {
  if (lightbox) { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
}

// Testimonial carousel
const track = document.getElementById('testimonialTrack');
const dots = document.querySelectorAll('.carousel-dot');
let currentSlide = 0;
let autoRotate;
function goToSlide(n) {
  const total = dots.length;
  if (!total) return;
  currentSlide = ((n % total) + total) % total;
  if (track) track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
  dots.forEach((d, i) => { d.classList.toggle('active', i === currentSlide); d.setAttribute('aria-selected', i === currentSlide ? 'true' : 'false'); });
}
if (dots.length) {
  dots.forEach(dot => { dot.addEventListener('click', () => { goToSlide(parseInt(dot.dataset.slide)); resetAutoRotate(); }); });
  autoRotate = setInterval(() => goToSlide(currentSlide + 1), 5000);
}
function resetAutoRotate() { clearInterval(autoRotate); autoRotate = setInterval(() => goToSlide(currentSlide + 1), 5000); }

// Contact form validation
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    [name, email, message].forEach(f => { if(f) f.classList.remove('invalid'); });
    document.querySelectorAll('.form-error').forEach(el => el.style.display = 'none');
    if (name && !name.value.trim()) { name.classList.add('invalid'); document.getElementById('nameError').style.display = 'block'; valid = false; }
    if (email && (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value))) { email.classList.add('invalid'); document.getElementById('emailError').style.display = 'block'; valid = false; }
    if (message && !message.value.trim()) { message.classList.add('invalid'); document.getElementById('messageError').style.display = 'block'; valid = false; }
    if (valid && formSuccess) {
      form.style.display = 'none';
      formSuccess.style.display = 'block';
      setTimeout(() => { form.style.display = ''; formSuccess.style.display = 'none'; form.reset(); }, 4000);
    }
  });
}
