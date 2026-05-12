const ADMIN_CREDENTIALS = { username: 'admin', password: 'boxed123' };
const ADMIN_SESSION_KEY = 'bwcAdminSession';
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
    { imageDataUrl:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zZW0iIGZpbGw9IiM0YTRhNGEiPkxpZmluZyBSb29tIE1vdmU8L3RleHQ+PC9zdmc+', label:'Living Room Move', filter:'home', cat:'Home Move' },
    { imageDataUrl:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zZW0iIGZpbGw9IiM0YTRhNGEiPlBhY2tpbmcgRGF5PC90ZXh0Pjwvc3ZnPg==', label:'Packing Day', filter:'packing', cat:'Packing' },
    { imageDataUrl:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zZW0iIGZpbGw9IiM0YTRhNGEiPkRlbGl2ZXJ5IERheTwvdGV4dD48L3N2Zz4=', label:'Delivery Day', filter:'delivery', cat:'Delivery' },
    { imageDataUrl:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zZW0iIGZpbGw9IiM0YTRhNGEiPkJveCBMYWJlbGxpbmc8L3RleHQ+PC9zdmc+', label:'Box Labelling', filter:'packing', cat:'Packing' },
    { imageDataUrl:'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjQwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iMC4zZW0iIGZpbGw9IiM0YTRhNGEiPkhhcHB5IEhvbWU8L3RleHQ+PC9zdmc+', label:'Happy Home', filter:'delivery', cat:'Delivery' },
  ],
};

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSiteContent() {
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

function saveSiteContent(content) {
  localStorage.setItem(SITE_CONTENT_KEY, JSON.stringify(content));
}

function renderAdminEditors() {
  const content = getSiteContent();
  document.getElementById('heroEyebrow').value = content.hero.eyebrow;
  document.getElementById('heroTitleLine1').value = content.hero.titleLine1;
  document.getElementById('heroTitleHighlight').value = content.hero.titleHighlight;
  document.getElementById('heroTitleSubtitle').value = content.hero.titleSubtitle;
  document.getElementById('heroParagraph').value = content.hero.description;
  document.getElementById('heroCtaText').value = content.hero.ctaText;
  document.getElementById('heroPhoneText').value = content.hero.phoneText;
  renderGalleryEditor(content.gallery);
}

function renderGalleryEditor(gallery) {
  const container = document.getElementById('galleryEditorList');
  if (!container) return;
  container.innerHTML = gallery
    .map((item, index) => `
      <div class="gallery-editor-card" data-image-data-url="${escapeHtml(item.imageDataUrl)}">
        <h3>Gallery item ${index + 1}</h3>
        <div class="editor-grid">
          <div class="form-field">
            <label for="galleryImage-${index}">Upload Image</label>
            <input id="galleryImage-${index}" name="galleryItemImage" data-index="${index}" type="file" accept="image/*" />
            ${item.imageDataUrl ? `<img src="${item.imageDataUrl}" alt="Preview" style="max-width:100px; max-height:100px; margin-top:8px;" />` : ''}
          </div>
          <div class="form-field">
            <label for="galleryLabel-${index}">Item Label</label>
            <input id="galleryLabel-${index}" name="galleryItemLabel" data-index="${index}" value="${escapeHtml(item.label)}" />
          </div>
          <div class="form-field">
            <label for="galleryFilter-${index}">Filter Category</label>
            <select id="galleryFilter-${index}" name="galleryItemFilter" data-index="${index}">
              <option value="home" ${item.filter === 'home' ? 'selected' : ''}>home</option>
              <option value="office" ${item.filter === 'office' ? 'selected' : ''}>office</option>
              <option value="packing" ${item.filter === 'packing' ? 'selected' : ''}>packing</option>
              <option value="delivery" ${item.filter === 'delivery' ? 'selected' : ''}>delivery</option>
            </select>
          </div>
          <div class="form-field">
            <label for="galleryCat-${index}">Display Category</label>
            <input id="galleryCat-${index}" name="galleryItemCat" data-index="${index}" value="${escapeHtml(item.cat)}" />
          </div>
        </div>
      </div>
    `)
    .join('');
}

function collectHeroEditorData() {
  return {
    eyebrow: document.getElementById('heroEyebrow')?.value.trim() || DEFAULT_SITE_CONTENT.hero.eyebrow,
    titleLine1: document.getElementById('heroTitleLine1')?.value.trim() || DEFAULT_SITE_CONTENT.hero.titleLine1,
    titleHighlight: document.getElementById('heroTitleHighlight')?.value.trim() || DEFAULT_SITE_CONTENT.hero.titleHighlight,
    titleSubtitle: document.getElementById('heroTitleSubtitle')?.value.trim() || DEFAULT_SITE_CONTENT.hero.titleSubtitle,
    description: document.getElementById('heroParagraph')?.value.trim() || DEFAULT_SITE_CONTENT.hero.description,
    ctaText: document.getElementById('heroCtaText')?.value.trim() || DEFAULT_SITE_CONTENT.hero.ctaText,
    phoneText: document.getElementById('heroPhoneText')?.value.trim() || DEFAULT_SITE_CONTENT.hero.phoneText,
  };
}

function collectGalleryEditorData() {
  const cards = document.querySelectorAll('.gallery-editor-card');
  return Array.from(cards).map((card, index) => {
    const previewImage = card.querySelector('img');
    return {
      imageDataUrl: card.dataset.imageDataUrl || previewImage?.src || DEFAULT_SITE_CONTENT.gallery[index]?.imageDataUrl || '',
      label: card.querySelector('[name="galleryItemLabel"]')?.value.trim() || DEFAULT_SITE_CONTENT.gallery[index]?.label || '',
      filter: card.querySelector('[name="galleryItemFilter"]')?.value || DEFAULT_SITE_CONTENT.gallery[index]?.filter || 'home',
      cat: card.querySelector('[name="galleryItemCat"]')?.value.trim() || DEFAULT_SITE_CONTENT.gallery[index]?.cat || '',
    };
  });
}

function showAdminMessage(message) {
  const messageElement = document.getElementById('adminSaveMessage');
  if (!messageElement) return;
  messageElement.textContent = message;
  setTimeout(() => {
    if (messageElement.textContent === message) messageElement.textContent = '';
  }, 4500);
}

function saveHeroCopy() {
  const content = getSiteContent();
  content.hero = collectHeroEditorData();
  saveSiteContent(content);
  showAdminMessage('Page copy saved successfully.');
}

function saveGallery() {
  const content = getSiteContent();
  content.gallery = collectGalleryEditorData();
  saveSiteContent(content);
  showAdminMessage('Gallery saved successfully.');
}

function isAuthenticated() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function setAuthenticated(value) {
  if (value) sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
  else sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

function getSavedSubmissions() {
  try {
    return JSON.parse(localStorage.getItem('bwcQuoteSubmissions') || '[]');
  } catch {
    return [];
  }
}

function formatDateTime(value) {
  try {
    const date = new Date(value);
    return date.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return value;
  }
}

function renderSubmissions() {
  const submissions = getSavedSubmissions();
  const body = document.getElementById('submissionsBody');
  const count = document.getElementById('submissionCount');
  const lastSubmitted = document.getElementById('lastSubmitted');

  if (!body || !count || !lastSubmitted) return;

  count.textContent = submissions.length;
  lastSubmitted.textContent = submissions.length
    ? formatDateTime(submissions[0].submittedAt)
    : '—';

  if (!submissions.length) {
    body.innerHTML = '<tr><td colspan="7" class="empty-state">No submissions yet.</td></tr>';
    return;
  }

  body.innerHTML = submissions
    .map((item, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${item.clientName}</td>
        <td>${item.movingFrom}</td>
        <td>${item.movingTo}</td>
        <td>${item.currentFloorPosition}</td>
        <td>${item.destinationFloorPosition}</td>
        <td>${formatDateTime(item.submittedAt)}</td>
      </tr>
    `)
    .join('');
}

function clearSubmissions() {
  localStorage.removeItem('bwcQuoteSubmissions');
  renderSubmissions();
}

function showLogin() {
  document.getElementById('loginShell')?.classList.remove('hidden');
  document.getElementById('dashboardShell')?.classList.add('hidden');
}

function showDashboard() {
  document.getElementById('loginShell')?.classList.add('hidden');
  document.getElementById('dashboardShell')?.classList.remove('hidden');
  renderSubmissions();
  renderAdminEditors();
}

function authenticateAdmin(username, password) {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
}

document.addEventListener('DOMContentLoaded', () => {
  const loginButton = document.getElementById('loginButton');
  const logoutButton = document.getElementById('logoutButton');
  const refreshButton = document.getElementById('refreshButton');
  const clearButton = document.getElementById('clearButton');
  const saveHeroCopyButton = document.getElementById('saveHeroCopyButton');
  const saveGalleryButton = document.getElementById('saveGalleryButton');
  const loginError = document.getElementById('loginError');

  saveHeroCopyButton?.addEventListener('click', saveHeroCopy);
  saveGalleryButton?.addEventListener('click', saveGallery);

  // File upload listeners
  document.addEventListener('change', (e) => {
    if (e.target.matches('[name="galleryItemImage"]')) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = event.target.result;
          e.target.closest('.gallery-editor-card').dataset.imageDataUrl = dataUrl;
          // Update preview
          let img = e.target.nextElementSibling;
          if (!img || img.tagName !== 'IMG') {
            img = document.createElement('img');
            img.style.maxWidth = '100px';
            img.style.maxHeight = '100px';
            img.style.marginTop = '8px';
            e.target.parentNode.appendChild(img);
          }
          img.src = dataUrl;
        };
        reader.readAsDataURL(file);
      }
    }
  });

  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  function switchAdminSection(sectionId) {
    document.querySelectorAll('.module-section').forEach((section) => {
      section.classList.toggle('active', section.id === sectionId);
    });
    sidebarLinks.forEach((button) => {
      button.classList.toggle('active', button.dataset.section === sectionId);
    });
  }

  sidebarLinks.forEach((button) => {
    button.addEventListener('click', () => {
      switchAdminSection(button.dataset.section);
    });
  });

  loginButton?.addEventListener('click', () => {
    const username = document.getElementById('adminUsername')?.value.trim();
    const password = document.getElementById('adminPassword')?.value.trim();

    if (!username || !password) {
      if (loginError) loginError.textContent = 'Please enter both username and password.';
      return;
    }

    if (authenticateAdmin(username, password)) {
      setAuthenticated(true);
      if (loginError) loginError.textContent = '';
      showDashboard();
      switchAdminSection('overviewSection');
    } else {
      if (loginError) loginError.textContent = 'Invalid credentials. Try again.';
    }
  });

  logoutButton?.addEventListener('click', () => {
    setAuthenticated(false);
    showLogin();
  });

  refreshButton?.addEventListener('click', () => {
    renderSubmissions();
    switchAdminSection('overviewSection');
  });
  clearButton?.addEventListener('click', () => {
    if (confirm('Delete all client submissions? This cannot be undone.')) {
      clearSubmissions();
    }
  });

  if (isAuthenticated()) {
    showDashboard();
    switchAdminSection('overviewSection');
  } else {
    showLogin();
  }
});
