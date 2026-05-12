const SITE_CONTENT_KEY = 'bwcSiteContent';
const DEFAULT_SITE_CONTENT = {
  hero: {
    eyebrow: "Nairobi's Trusted Moving Specialists",
    titleLine1: 'We Move',
    titleHighlight: 'Your World',
    titleSubtitle: 'With Care.',
    description: 'Professional, reliable, and affordable moving services across Nairobi and beyond. From homes to offices — we handle every move with precision and pride.',
    ctaText: 'Get a Free Quote →',
    phoneText: '📞 0748 851 679',
  },
  gallery: [
    { imageUrl:'https://via.placeholder.com/400x300/a5c2a5/528052?text=Living+Room+Move', label:'Living Room Move', filter:'home', cat:'Home Move' },
    { imageUrl:'https://via.placeholder.com/400x300/3e6640/77a177?text=Packing+Day', label:'Packing Day', filter:'packing', cat:'Packing' },
    { imageUrl:'https://via.placeholder.com/400x300/223724/528052?text=Delivery+Day', label:'Delivery Day', filter:'delivery', cat:'Delivery' },
    { imageUrl:'https://via.placeholder.com/400x300/a07a12/f0cc6e?text=Box+Labelling', label:'Box Labelling', filter:'packing', cat:'Packing' },
    { imageUrl:'https://via.placeholder.com/400x300/e4b030/7a5c0c?text=Happy+Home', label:'Happy Home', filter:'delivery', cat:'Delivery' },
  ],
};

function getSavedSiteContent() {
  try {
    const raw = localStorage.getItem(SITE_CONTENT_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const saved = JSON.parse(raw);
    return {
      hero: { ...DEFAULT_SITE_CONTENT.hero, ...(saved.hero || {}) },
      gallery: Array.isArray(saved.gallery) && saved.gallery.length ? saved.gallery : DEFAULT_SITE_CONTENT.gallery,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

function applySavedSiteContent() {
  const content = getSavedSiteContent();
  const eyebrow = document.getElementById('hero-eyebrow');
  const heading = document.getElementById('hero-h1');
  const paragraph = document.getElementById('hero-p');
  const ctaButton = document.querySelector('#hero-cta .btn-gold');
  const phoneButton = document.querySelector('#hero-cta a[href^="tel:"]');

  if (eyebrow) eyebrow.textContent = content.hero.eyebrow;
  if (heading) {
    heading.innerHTML = `${content.hero.titleLine1}<br/><span class="gold-shimmer">${content.hero.titleHighlight}</span><br/><span class="text-sage-600" style="font-size:0.7em">${content.hero.titleSubtitle}</span>`;
  }
  if (paragraph) paragraph.textContent = content.hero.description;
  if (ctaButton) ctaButton.textContent = content.hero.ctaText;
  if (phoneButton) phoneButton.textContent = content.hero.phoneText;

  document.querySelectorAll('[data-lightbox-index]').forEach((item, index) => {
    const data = content.gallery[index];
    if (!data) return;
    item.dataset.cat = data.filter || 'home';
    const placeholder = item.querySelector('.gallery-placeholder');
    if (placeholder) {
      const imageSrc = data.imageDataUrl || data.imageUrl || '';
      placeholder.innerHTML = `
        <img src="${imageSrc}" alt="${data.label}" style="width:100%; height:100%; object-fit:cover; border-radius:12px;" />
        <span class="font-body text-white/80 text-xs tracking-wide uppercase">${data.label}</span>
      `;
    }
    const overlay = item.querySelector('.gallery-overlay');
    if (overlay) {
      const spans = overlay.querySelectorAll('span');
      if (spans[2]) spans[2].textContent = data.cat;
    }
  });
}

const galleryData = getSavedSiteContent().gallery;
let currentIndex = 0;
let visibleIndices = galleryData.map((_, i) => i);

function renderLightbox() {
  const d = galleryData[currentIndex];
  const image = document.getElementById('lightboxImage');
  const title = document.getElementById('lightboxTitle');
  const cat = document.getElementById('lightboxCat');
  const index = document.getElementById('lightboxIndex');

  if (!image || !title || !cat || !index) return;

  const lightboxSrc = d.imageDataUrl || d.imageUrl || '';
  image.innerHTML = `
    <img src="${lightboxSrc}" alt="${d.label}" style="width:100%; aspect-ratio:4/3; object-fit:cover; border-radius:12px;" />
  `;
  title.textContent = d.label;
  cat.textContent = d.cat;
  index.textContent = `${visibleIndices.indexOf(currentIndex) + 1} / ${visibleIndices.length}`;
}

function openLightbox(i) {
  currentIndex = i;
  renderLightbox();
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('hidden');
  lb.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.add('hidden');
  lb.classList.remove('show');
  document.body.style.overflow = '';
}

function nextPhoto() {
  const pos = visibleIndices.indexOf(currentIndex);
  currentIndex = visibleIndices[(pos + 1) % visibleIndices.length];
  renderLightbox();
}

function prevPhoto() {
  const pos = visibleIndices.indexOf(currentIndex);
  currentIndex = visibleIndices[(pos - 1 + visibleIndices.length) % visibleIndices.length];
  renderLightbox();
}

function getQuoteFormData() {
  const name = document.getElementById('quoteName')?.value.trim();
  const from = document.getElementById('quoteFrom')?.value.trim();
  const to = document.getElementById('quoteTo')?.value.trim();
  const currentFloor = document.getElementById('quoteCurrentFloor')?.value.trim();
  const destinationFloor = document.getElementById('quoteDestinationFloor')?.value.trim();

  if (!name || !from || !to || !currentFloor || !destinationFloor) return null;

  return {
    id: `quote-${Date.now()}`,
    clientName: name,
    movingFrom: from,
    movingTo: to,
    currentFloorPosition: currentFloor,
    destinationFloorPosition: destinationFloor,
    submittedAt: new Date().toISOString(),
  };
}

function clearQuoteForm() {
  document.getElementById('quoteName').value = '';
  document.getElementById('quoteFrom').value = '';
  document.getElementById('quoteTo').value = '';
  document.getElementById('quoteCurrentFloor').value = '';
  document.getElementById('quoteDestinationFloor').value = '';
}

function getSavedSubmissions() {
  try {
    return JSON.parse(localStorage.getItem('bwcQuoteSubmissions') || '[]');
  } catch {
    return [];
  }
}

function saveQuoteSubmission(submission) {
  const submissions = getSavedSubmissions();
  submissions.unshift(submission);
  localStorage.setItem('bwcQuoteSubmissions', JSON.stringify(submissions));
}

function filterGallery(cat) {
  document.querySelectorAll('.gallery-filter').forEach(btn => {
    btn.classList.remove('active-filter');
    btn.classList.add('border-sage-200', 'text-sage-600');
  });

  const activeBtn = document.querySelector(`[data-filter="${cat}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active-filter');
    activeBtn.classList.remove('border-sage-200', 'text-sage-600');
  }

  const items = document.querySelectorAll('.gallery-item');
  visibleIndices = [];
  items.forEach((item, i) => {
    const itemCat = item.getAttribute('data-cat');
    const show = cat === 'all' || itemCat === cat;
    item.style.opacity = show ? '1' : '0';
    item.style.transform = show ? 'scale(1)' : 'scale(0.9)';
    item.style.pointerEvents = show ? 'auto' : 'none';
    item.style.height = show ? 'auto' : '0';
    item.style.margin = show ? '' : '0';
    if (show) visibleIndices.push(i);
  });
}

function initPage() {
  const navbar = document.getElementById('navbar');
  const mobileMenu = document.getElementById('mobileMenu');

  applySavedSiteContent();

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('nav-scrolled');
    } else {
      navbar.classList.remove('nav-scrolled');
    }
  });

  document.getElementById('menuBtn')?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
  });

  const fadeEls = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el => observer.observe(el));

  const quoteButton = document.querySelector('[data-action="quote-submit"]');
  quoteButton?.addEventListener('click', () => {
    const quote = getQuoteFormData();
    if (!quote) {
      alert('Please fill in all quote fields before submitting.');
      return;
    }
    saveQuoteSubmission(quote);
    alert('Thank you! We will call you shortly.');
    clearQuoteForm();
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => filterGallery(btn.dataset.filter));
  });

  document.querySelectorAll('[data-lightbox-index]').forEach(item => {
    item.addEventListener('click', () => openLightbox(Number(item.dataset.lightboxIndex)));
  });

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', prevPhoto);
  document.getElementById('lightboxNext')?.addEventListener('click', nextPhoto);

  document.getElementById('lightbox')?.addEventListener('click', function(e) {
    if (e.target === this) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb || lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextPhoto();
    if (e.key === 'ArrowLeft') prevPhoto();
  });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      mobileMenu?.classList.add('hidden');
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

window.addEventListener('DOMContentLoaded', initPage);
window.addEventListener('load', () => {
  const eyebrow = document.getElementById('hero-eyebrow');
  const h1 = document.getElementById('hero-h1');
  const p = document.getElementById('hero-p');
  const cta = document.getElementById('hero-cta');

  setTimeout(() => { if (eyebrow) eyebrow.style.cssText += 'opacity:1;transform:translateY(0);transition:all 0.8s ease'; }, 200);
  setTimeout(() => { if (h1) h1.style.cssText += 'opacity:1;transform:translateY(0);transition:all 0.9s ease'; }, 450);
  setTimeout(() => { if (p) p.style.cssText += 'opacity:1;transform:translateY(0);transition:all 0.8s ease'; }, 700);
  setTimeout(() => { if (cta) cta.style.cssText += 'opacity:1;transform:translateY(0);transition:all 0.8s ease'; }, 900);
});
