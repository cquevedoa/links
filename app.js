import { PROFILE, SECTIONS } from './data.js';

const ICONS = {
  arrow: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>`,
  instagram: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"></rect>
      <circle cx="12" cy="12" r="4.2"></circle>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
    </svg>`,
  substack: `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 4h16v2.6H4V4zm0 5.1h16v2.6H4V9.1zm0 5.1h16V22l-8-4.5L4 22v-7.8z"/>
    </svg>`,
  spotify: `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.16a.75.75 0 1 1-.33-1.46c4.57-1.05 8.5-.6 11.66 1.34.35.22.46.68.25 1.03zm1.22-2.73a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.96-1.4a.94.94 0 1 1-.55-1.8c4.36-1.32 9.78-.68 13.49 1.6.44.27.58.85.31 1.29zm.11-2.84c-3.87-2.3-10.26-2.51-13.95-1.39a1.12 1.12 0 1 1-.65-2.15c4.24-1.29 11.3-1.04 15.74 1.6a1.12 1.12 0 0 1-1.14 1.94z"/>
    </svg>`,
  letterboxd: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6.2" cy="12" r="3.4" fill="#FF8000"/>
      <circle cx="12" cy="12" r="3.4" fill="#00E054"/>
      <circle cx="17.8" cy="12" r="3.4" fill="#40BCF4"/>
    </svg>`,
  medium: `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <ellipse cx="7" cy="12" rx="4.7" ry="4.9"/>
      <ellipse cx="14.7" cy="12" rx="2.4" ry="4.5"/>
      <ellipse cx="19.3" cy="12" rx="1" ry="4"/>
    </svg>`,
  wordpress: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M5.5 9.5l3.3 9 2.9-7.8M11.7 10.7l3 7.8 2.9-8.3c.4-1.2.1-2.5-.6-3.2"/>
    </svg>`,
  letralia: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      <line x1="9" y1="7" x2="16" y2="7"/>
      <line x1="9" y1="11" x2="14" y2="11"/>
    </svg>`,
  issuu: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>`,
  zine: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="8" y1="13" x2="16" y2="13"/>
      <line x1="8" y1="17" x2="13" y2="17"/>
    </svg>`,
  book: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>`,
  poetry: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
      <line x1="16" y1="8" x2="2" y2="22"/>
      <line x1="17.5" y1="15" x2="9" y2="15"/>
    </svg>`,
};

/**
 * Minimalist stylized Buenos Aires cartographic SVG (Río de la Plata,
 * Palermo parks, Av. 9 de Julio & coastal silhouette).
 */
const BUENOS_AIRES_MAP_SVG = `
  <svg class="map-svg" viewBox="0 0 420 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="420" height="200" fill="var(--map-land)"/>

    <!-- Subtle Buenos Aires urban grid -->
    <g stroke="var(--map-grid)" stroke-width="1">
      <path d="M0 30 L320 30 M0 55 L340 55 M0 80 L360 80 M0 105 L380 105 M0 130 L370 130 M0 155 L350 155 M0 180 L330 180"/>
      <path d="M35 0 L35 200 M70 0 L70 200 M105 0 L105 200 M140 0 L140 200 M175 0 L175 200 M210 0 L210 200 M245 0 L245 200 M280 0 L280 200"/>
    </g>

    <!-- Bosques de Palermo & Reserva Ecológica parks -->
    <path d="M135 22 C160 15, 196 24, 212 46 C220 58, 200 72, 178 66 C152 60, 122 36, 135 22 Z" fill="var(--map-park)"/>
    <path d="M312 104 C330 100, 344 120, 340 150 C336 168, 314 166, 306 146 C300 128, 302 108, 312 104 Z" fill="var(--map-park)"/>
    <ellipse cx="94" cy="112" rx="22" ry="13" fill="var(--map-park)"/>

    <!-- Río de la Plata shoreline (northeast diagonal) -->
    <path d="M235 -10 C272 28, 318 60, 355 96 C378 118, 382 152, 428 190 L428 -10 Z" fill="var(--map-water)"/>
    <!-- Puerto Madero docks -->
    <rect x="288" y="102" width="12" height="58" rx="3" fill="var(--map-water)" transform="rotate(-12 288 102)"/>

    <!-- Major Avenues (Libertador, 9 de Julio, Corrientes, Rivadavia) -->
    <g fill="none" stroke-linecap="round">
      <path d="M18 14 C112 36, 198 62, 294 106" stroke="var(--map-road-major)" stroke-width="5"/>
      <path d="M226 10 L212 195" stroke="var(--map-road-major)" stroke-width="5.5"/>
      <path d="M0 108 L315 114" stroke="var(--map-road)" stroke-width="3.5"/>
      <path d="M0 78 L272 86" stroke="var(--map-road)" stroke-width="3"/>
      <path d="M115 0 L150 200" stroke="var(--map-road)" stroke-width="3"/>
      <path d="M40 164 C135 152, 222 146, 305 158" stroke="var(--map-road)" stroke-width="2.5"/>
    </g>
  </svg>
`;

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderBadge(brand) {
  const icon = ICONS[brand] || ICONS.book;
  return `<span class="brand-badge brand-${escapeHtml(brand)}" aria-hidden="true">${icon}</span>`;
}

function renderCardContent(card) {
  const title = escapeHtml(card.title);
  const subtitle = card.subtitle ? `<p class="card-subtitle">${escapeHtml(card.subtitle)}</p>` : '';

  switch (card.variant) {
    case 'featured':
      return `
        <img class="card-bg-img" src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}" loading="eager">
        <span class="card-arrow card-arrow-glass" aria-hidden="true">${ICONS.arrow}</span>
        <div class="featured-top">
          <span class="featured-brand-pill">
            ${renderBadge(card.brand)}
            ${card.brandLabel ? `<span class="featured-brand-label">${escapeHtml(card.brandLabel)}</span>` : ''}
          </span>
        </div>
        <div class="featured-panel">
          <div class="featured-meta">
            <h3 class="card-title">${title}</h3>
            ${subtitle}
          </div>
          ${card.cta ? `<span class="card-cta cta-${escapeHtml(card.brand)}">${escapeHtml(card.cta)}</span>` : ''}
        </div>
      `;

    case 'spotify':
      return `
        <div class="card-body">
          ${renderBadge(card.brand)}
          <div class="card-text">
            <h3 class="card-title">${title}</h3>
            ${subtitle}
          </div>
          <span class="card-cta cta-spotify">${escapeHtml(card.cta || 'Escuchar')}</span>
        </div>
        <div class="card-media">
          <img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}" loading="eager">
        </div>
      `;

    case 'social':
      return `
        <span class="card-arrow" aria-hidden="true">${ICONS.arrow}</span>
        ${renderBadge(card.brand)}
        <div class="card-text">
          <h3 class="card-title">${title}</h3>
          ${subtitle}
        </div>
        <span class="card-cta cta-${escapeHtml(card.brand)}">${escapeHtml(card.cta || 'Abrir')}</span>
      `;

    case 'map':
      return `
        ${BUENOS_AIRES_MAP_SVG}
        <span class="card-arrow card-arrow-glass" aria-hidden="true">${ICONS.arrow}</span>
        <div class="map-pin" aria-hidden="true">
          <span class="map-pin-pulse"></span>
          <span class="map-pin-dot"></span>
        </div>
        <div class="map-pill">
          ${title} <span>· ${escapeHtml(card.subtitle)}</span>
        </div>
      `;

    case 'letterboxd':
      return `
        <span class="card-arrow" aria-hidden="true">${ICONS.arrow}</span>
        <div class="card-body">
          ${renderBadge('letterboxd')}
          <div class="card-text">
            <h3 class="card-title">${title}</h3>
            ${subtitle}
          </div>
          <span class="card-cta cta-letterboxd">${escapeHtml(card.cta || 'Ver')}</span>
        </div>
        ${
          card.span !== '1x1'
            ? `<div class="letterboxd-art" aria-hidden="true">
          <div class="lb-dots">
            <span class="lb-dot lb-dot-orange"></span>
            <span class="lb-dot lb-dot-green"></span>
            <span class="lb-dot lb-dot-blue"></span>
          </div>
          <div class="lb-stars">★★★★★</div>
        </div>`
            : ''
        }
      `;

    case 'photo':
      if (card.compactOverlay) {
        return `
          <img class="card-bg-img" src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}" loading="eager">
          <span class="photo-badge-top">${renderBadge(card.brand)}</span>
          <span class="card-arrow card-arrow-glass" aria-hidden="true">${ICONS.arrow}</span>
          <div class="photo-caption">
            <h3 class="card-title">${title}</h3>
            ${subtitle}
          </div>
        `;
      }
      return `
        <img class="card-bg-img" src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}" loading="eager">
        <span class="card-arrow card-arrow-glass" aria-hidden="true">${ICONS.arrow}</span>
        <div class="photo-caption">
          <div class="photo-pill">
            <h3 class="card-title">${title}</h3>
            ${subtitle}
          </div>
        </div>
      `;

    case 'cover':
      return `
        <img class="card-bg-img" src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}" loading="eager">
        ${card.badge ? `<span class="cover-tag">${escapeHtml(card.badge)}</span>` : ''}
        <span class="card-arrow card-arrow-glass" aria-hidden="true">${ICONS.arrow}</span>
        <div class="cover-caption">
          <h3 class="card-title">${title}</h3>
          ${subtitle}
        </div>
      `;

    case 'horizontal':
      return `
        <div class="card-body">
          ${renderBadge(card.brand)}
          <div class="card-text">
            <h3 class="card-title">${title}</h3>
            ${subtitle}
          </div>
        </div>
        <div class="card-media">
          <img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}" loading="eager">
        </div>
      `;

    case 'compact':
      return `
        <span class="card-arrow" aria-hidden="true">${ICONS.arrow}</span>
        <div class="compact-top">
          ${
            card.image
              ? `<div class="compact-thumb"><img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.imageAlt || card.title)}"${card.imagePosition ? ` style="object-position:${escapeHtml(card.imagePosition)}"` : ''} loading="eager"></div>`
              : renderBadge(card.brand)
          }
        </div>
        <div class="card-text">
          ${card.badge ? `<span class="compact-pill">${escapeHtml(card.badge)}</span>` : ''}
          <h3 class="card-title">${title}</h3>
          ${subtitle}
        </div>
      `;

    case 'quote':
      return `
        <span class="card-arrow" aria-hidden="true">${ICONS.arrow}</span>
        <span class="quote-mark" aria-hidden="true">“</span>
        <div class="card-text">
          ${card.badge ? `<span class="compact-pill">${escapeHtml(card.badge)}</span>` : ''}
          <h3 class="card-title">${title}</h3>
          ${subtitle}
        </div>
      `;

    default:
      return `
        <span class="card-arrow" aria-hidden="true">${ICONS.arrow}</span>
        <h3 class="card-title">${title}</h3>
        ${subtitle}
      `;
  }
}

function renderProfile() {
  const avatar = document.getElementById('profile-avatar');
  const nameEl = document.getElementById('profile-name');
  const bioEl = document.getElementById('profile-bio');

  if (avatar) {
    avatar.src = PROFILE.avatar;
    avatar.alt = PROFILE.name;
  }
  if (nameEl) {
    nameEl.textContent = PROFILE.name;
  }
  if (bioEl) {
    bioEl.innerHTML = PROFILE.bioLines.map((line) => `<p>${escapeHtml(line)}</p>`).join('');
  }
}

function renderGrid() {
  const root = document.getElementById('bento-root');
  if (!root) return;

  let cardIndex = 0;
  const fragment = document.createDocumentFragment();

  for (const section of SECTIONS) {
    const sectionEl = document.createElement('section');
    sectionEl.className = 'bento-section';
    if (section.title) {
      const headingId = `section-${section.id}`;
      sectionEl.setAttribute('aria-labelledby', headingId);
      const h2 = document.createElement('h2');
      h2.id = headingId;
      h2.className = 'section-heading';
      h2.textContent = section.title;
      sectionEl.appendChild(h2);
    }

    const gridEl = document.createElement('div');
    gridEl.className = 'bento-grid';

    for (const card of section.cards) {
      const a = document.createElement('a');
      a.href = card.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const classes = ['bento-card', `span-${card.span}`, `card-${card.variant}`];
      if (card.variant === 'social' && card.brand) {
        classes.push(`tint-${card.brand}`);
      }
      if (card.compactOverlay) {
        classes.push('is-compact-overlay');
      }
      a.className = classes.join(' ');

      // Non-uniform, tight stagger (capped so lower cards never feel slow)
      const delay = Math.min(cardIndex * 36, 320);
      a.style.setProperty('--enter-delay', `${delay}ms`);
      a.setAttribute('aria-label', `${card.title}${card.subtitle ? ` — ${card.subtitle}` : ''}`);
      a.innerHTML = renderCardContent(card);

      gridEl.appendChild(a);
      cardIndex += 1;
    }

    sectionEl.appendChild(gridEl);
    fragment.appendChild(sectionEl);
  }

  root.innerHTML = '';
  root.appendChild(fragment);
}

function setupDock() {
  const shareBtn = document.getElementById('share-btn');
  const themeBtn = document.getElementById('theme-btn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const url = PROFILE.shareUrl || window.location.href;
      try {
        if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
          await navigator.share({
            title: PROFILE.name,
            text: PROFILE.bioLines.join(' '),
            url,
          });
          return;
        }
        await navigator.clipboard.writeText(url);
        shareBtn.classList.add('is-copied');
        const label = shareBtn.querySelector('.dock-label');
        if (label) label.textContent = 'Copiado';
        showToast('Enlace copiado: cquevedo.ar/links');
        setTimeout(() => {
          shareBtn.classList.remove('is-copied');
          if (label) label.textContent = 'Compartir';
        }, 1800);
      } catch (_) {
        showToast(url);
      }
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('bento-theme', next);
      } catch (_) {}
    });
  }
}

renderProfile();
renderGrid();
setupDock();
