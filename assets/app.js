(() => {
  const DATA = window.PORTFOLIO_DATA;
  let currentLang = localStorage.getItem('portfolio_lang') || 'es';
  let currentTheme = localStorage.getItem('portfolio_theme') || 'dark';
  let currentFilter = 'all';
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('portfolio_theme', currentTheme);
    const btn = $('theme-toggle');
    if (btn) {
      btn.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('aria-label', currentTheme === 'dark' ? 'Tema claro' : 'Tema oscuro');
    }
  }

  function getMetricIcon(kind) {
    const icons = {
      layers: '▣',
      code: '</>',
      shield: '🛡',
      check: '✓',
    };
    return icons[kind] || '★';
  }

  function getMockupSvg(type) {
    const mockups = {
      erp: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="m1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient></defs>
        <rect width="400" height="180" fill="url(#m1)"/>
        <rect x="24" y="24" width="352" height="132" rx="10" fill="#0b0d1f" stroke="#8b5cf6" stroke-opacity="0.45"/>
        <rect x="40" y="42" width="84" height="16" rx="4" fill="#7c3aed"/>
        <rect x="40" y="68" width="96" height="72" rx="6" fill="#131731"/>
        <rect x="148" y="42" width="212" height="44" rx="6" fill="#131731"/>
        <rect x="162" y="54" width="70" height="8" rx="4" fill="#a78bfa"/>
        <rect x="162" y="68" width="120" height="6" rx="3" fill="#475569"/>
        <rect x="148" y="96" width="100" height="44" rx="6" fill="#131731"/>
        <rect x="260" y="96" width="100" height="44" rx="6" fill="#131731"/>
        <path d="M158 130 L178 112 L196 122 L222 104 L238 114" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="310" cy="118" r="14" fill="none" stroke="#8b5cf6" stroke-width="5" stroke-dasharray="60 30"/>
      </svg>`,
      sigo: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="m2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#064e3b"/></linearGradient></defs>
        <rect width="400" height="180" fill="url(#m2)"/>
        <rect x="24" y="24" width="352" height="132" rx="10" fill="#0b1020" stroke="#10b981" stroke-opacity="0.45"/>
        <rect x="40" y="42" width="110" height="22" rx="5" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-opacity="0.5"/>
        <text x="95" y="57" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="10" font-weight="700">SIGO · CVMSGI</text>
        <rect x="44" y="106" width="24" height="34" rx="4" fill="#f59e0b"/>
        <rect x="78" y="88" width="24" height="52" rx="4" fill="#f59e0b"/>
        <rect x="112" y="96" width="24" height="44" rx="4" fill="#10b981"/>
        <rect x="146" y="76" width="24" height="64" rx="4" fill="#10b981"/>
        <rect x="196" y="42" width="164" height="98" rx="8" fill="#111827"/>
        <rect x="210" y="58" width="108" height="8" rx="4" fill="#94a3b8"/>
        <rect x="210" y="76" width="134" height="6" rx="3" fill="#334155"/>
        <rect x="210" y="92" width="120" height="6" rx="3" fill="#334155"/>
        <rect x="210" y="110" width="66" height="16" rx="4" fill="#10b981"/>
      </svg>`,
      system: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="m3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#050814"/><stop offset="100%" stop-color="#3b0764"/></linearGradient></defs>
        <rect width="400" height="180" fill="url(#m3)"/>
        <rect x="142" y="16" width="116" height="148" rx="16" fill="#090d1e" stroke="#8b5cf6" stroke-width="2.5"/>
        <rect x="156" y="34" width="88" height="24" rx="6" fill="#7c3aed" fill-opacity="0.3" stroke="#a78bfa"/>
        <text x="200" y="50" text-anchor="middle" fill="#f3e8ff" font-family="monospace" font-size="9" font-weight="700">RANK · S</text>
        <rect x="156" y="70" width="88" height="6" rx="3" fill="#1e293b"/>
        <rect x="156" y="70" width="70" height="6" rx="3" fill="#8b5cf6"/>
        <rect x="156" y="88" width="88" height="18" rx="5" fill="#131731"/>
        <rect x="156" y="112" width="88" height="18" rx="5" fill="#131731"/>
        <rect x="156" y="136" width="88" height="16" rx="5" fill="#6366f1"/>
        <circle cx="80" cy="90" r="32" fill="#7c3aed" fill-opacity="0.18"/>
        <circle cx="320" cy="90" r="32" fill="#38bdf8" fill-opacity="0.14"/>
      </svg>`,
      tasas: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="m4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0c1428"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs>
        <rect width="400" height="180" fill="url(#m4)"/>
        <rect x="40" y="28" width="146" height="58" rx="10" fill="#111827" stroke="#38bdf8" stroke-opacity="0.45"/>
        <text x="56" y="50" fill="#7dd3fc" font-family="monospace" font-size="10">USD / BCV</text>
        <text x="56" y="73" fill="#f8fafc" font-family="monospace" font-size="16" font-weight="700">Bs · Live</text>
        <rect x="214" y="28" width="146" height="58" rx="10" fill="#111827" stroke="#10b981" stroke-opacity="0.45"/>
        <text x="230" y="50" fill="#6ee7b7" font-family="monospace" font-size="10">USDT · P2P</text>
        <text x="230" y="73" fill="#f8fafc" font-family="monospace" font-size="16" font-weight="700">Mediana</text>
        <rect x="40" y="100" width="320" height="52" rx="10" fill="#0b0e1e" stroke="#8b5cf6" stroke-opacity="0.45"/>
        <text x="58" y="131" fill="#c4b5fd" font-family="monospace" font-size="14" font-weight="700">(300 $ + 120 €) / 3  =</text>
      </svg>`,
      sos: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="m5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#172554"/><stop offset="100%" stop-color="#4c1d95"/></linearGradient></defs>
        <rect width="400" height="180" fill="url(#m5)"/>
        <rect x="28" y="22" width="344" height="136" rx="12" fill="#090d1f" stroke="#818cf8" stroke-opacity="0.5"/>
        <circle cx="48" cy="38" r="4" fill="#ef4444"/>
        <circle cx="62" cy="38" r="4" fill="#f59e0b"/>
        <circle cx="76" cy="38" r="4" fill="#10b981"/>
        <text x="200" y="96" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, sans-serif" font-size="24" font-weight="900">soslaguaira.com</text>
        <rect x="136" y="114" width="128" height="22" rx="11" fill="#7c3aed"/>
        <text x="200" y="129" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, sans-serif" font-size="10" font-weight="700">ONLINE · CI/CD</text>
      </svg>`,
      cli: `<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="180" fill="#0b0e1e"/>
        <rect x="28" y="24" width="344" height="132" rx="10" fill="#05070f" stroke="#6366f1" stroke-opacity="0.45"/>
        <text x="46" y="54" fill="#a78bfa" font-family="monospace" font-size="12">$ python registro2.py</text>
        <text x="46" y="78" fill="#cbd5e1" font-family="monospace" font-size="11">1 - Registrar alumno</text>
        <text x="46" y="98" fill="#cbd5e1" font-family="monospace" font-size="11">2 - Lista de alumnos</text>
        <text x="46" y="118" fill="#cbd5e1" font-family="monospace" font-size="11">3 - Buscar alumno</text>
        <text x="46" y="138" fill="#6ee7b7" font-family="monospace" font-size="11">&gt; Listo_</text>
      </svg>`,
    };
    return mockups[type] || mockups.erp;
  }

  function renderProjects(t) {
    const grid = $('projects-grid');
    if (!grid) return;
    const filtered =
      currentFilter === 'all'
        ? t.projects.items
        : t.projects.items.filter((p) => p.categories.includes(currentFilter));

    grid.innerHTML = filtered
      .map((p) => {
        const tagsHtml = p.tags.map((tag) => `<span class="tag subtle">${escapeHtml(tag)}</span>`).join('');
        const linksHtml = p.links
          .map((link) =>
            link.url
              ? `<a class="project-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} →</a>`
              : `<span class="project-link muted">${escapeHtml(link.label)}</span>`
          )
          .join('');
        return `
          <article class="project-card">
            <div class="project-preview">
              ${getMockupSvg(p.mockup)}
              <span class="project-num">${escapeHtml(p.num)}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-desc">${escapeHtml(p.description)}</p>
              <div class="tag-row">${tagsHtml}</div>
              <div class="project-footer">${linksHtml}</div>
            </div>
          </article>`;
      })
      .join('');
  }

  function renderFilters(t) {
    const bar = $('projects-filters');
    if (!bar) return;
    bar.innerHTML = t.projects.filters
      .map(
        (f) =>
          `<button type="button" class="filter-btn ${currentFilter === f.key ? 'active' : ''}" data-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join('');

    bar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        renderFilters(t);
        renderProjects(t);
      });
    });
  }

  function render() {
    const t = DATA[currentLang] || DATA.es;
    const c = DATA.contact;

    document.documentElement.lang = currentLang;
    document.title = t.metaTitle;
    $('lang-toggle').textContent = currentLang === 'es' ? 'EN' : 'ES';

    // Nav
    $('nav-home').textContent = t.nav.home;
    $('nav-about').textContent = t.nav.about;
    $('nav-skills').textContent = t.nav.skills;
    $('nav-projects').textContent = t.nav.projects;
    $('nav-experience').textContent = t.nav.experience;
    $('nav-contact').textContent = t.nav.contact;
    $('nav-hire-label').textContent = t.nav.hire;

    // Hero
    $('hero-badge').textContent = t.hero.badge;
    $('hero-greeting').textContent = t.hero.greeting;
    $('hero-name').textContent = t.hero.nameHighlight;
    $('hero-headline').textContent = t.hero.headline;
    $('hero-summary').textContent = t.hero.summary;
    $('cta-projects-label').textContent = t.hero.ctaPrimary;
    $('cta-print-label').textContent = t.hero.ctaSecondary;
    $('tech-strip-label').textContent = t.hero.techLabel;
    $('print-contact-line').textContent = `${c.phone}  |  ${c.email}  |  ${c.websiteLabel}  |  ${c.githubLabel}  |  ${c.location}`;

    $('tech-strip').innerHTML = DATA.techIcons
      .map(
        (ti) =>
          `<span class="tech-badge" title="${escapeHtml(ti.name)}" style="background:${ti.color};color:${ti.textColor || '#ffffff'}">${escapeHtml(ti.short)}</span>`
      )
      .join('');

    // About & 2x2 metrics
    $('about-tag').textContent = t.about.tag;
    $('about-title').textContent = t.about.title;
    $('about-paragraphs').innerHTML = t.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    $('about-cta').textContent = t.about.cta;
    $('metrics-cross').innerHTML = t.about.metrics
      .map(
        (m) => `
        <div class="metric-cell">
          <div class="metric-icon" aria-hidden="true">${getMetricIcon(m.icon)}</div>
          <div>
            <div class="metric-val">${escapeHtml(m.value)}</div>
            <div class="metric-lbl">${escapeHtml(m.label)}</div>
          </div>
        </div>`
      )
      .join('');

    // Skills 3x3
    $('skills-tag').textContent = t.skills.tag;
    $('skills-title').textContent = t.skills.title;
    $('skills-bars').innerHTML = t.skills.bars
      .map(
        (s) => `
        <div class="skill-bar-item">
          <div class="skill-bar-top">
            <span class="skill-bar-left">
              <span class="skill-mini-icon" style="background:${s.color};color:${s.textColor || '#ffffff'}">${escapeHtml(s.short)}</span>
              <span>${escapeHtml(s.name)}</span>
            </span>
            <span class="skill-pct">${Number(s.pct)}%</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${Number(s.pct)}%"></div></div>
        </div>`
      )
      .join('');
    $('extra-skills-label').textContent = t.skills.extraLabel;
    $('extra-skills-tags').innerHTML = t.skills.extraTags
      .map((tag) => `<span class="tag subtle">${escapeHtml(tag)}</span>`)
      .join('');

    // Projects
    $('projects-tag').textContent = t.projects.tag;
    $('projects-title').textContent = t.projects.title;
    renderFilters(t);
    renderProjects(t);

    // Experience
    $('exp-tag').textContent = t.experience.tag;
    $('exp-title').textContent = t.experience.title;
    $('experience-list').innerHTML = t.experience.items
      .map(
        (e) => `
        <article class="exp-card ${e.current ? 'current' : ''}">
          <div class="exp-header">
            <div>
              <h3 class="exp-role">${escapeHtml(e.role)}</h3>
              <p class="exp-company">${escapeHtml(e.company)}</p>
            </div>
            <div class="exp-meta">
              <div>${escapeHtml(e.period)}</div>
              <div>${escapeHtml(e.location)}</div>
            </div>
          </div>
          <ul class="exp-bullets">
            ${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
        </article>`
      )
      .join('');

    // Education
    $('edu-card-title').textContent = t.education.degreeTitle;
    $('edu-degree').textContent = t.education.degree;
    $('edu-school').textContent = t.education.school;
    $('edu-period').textContent = t.education.period;
    $('lang-card-title').textContent = t.education.langTitle;
    $('languages-list').innerHTML = t.education.languages
      .map(
        (l) => `
        <div class="lang-row">
          <div class="lang-top"><span>${escapeHtml(l.name)}</span><span style="color:var(--text-muted)">${escapeHtml(l.level)}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${Number(l.pct)}%"></div></div>
        </div>`
      )
      .join('');
    $('courses-card-title').textContent = t.education.coursesTitle;
    $('courses-list').innerHTML = t.education.courses.map((cr) => `<li>${escapeHtml(cr)}</li>`).join('');

    // Footer Contact Band
    $('contact-tag').textContent = t.footer.tag;
    $('contact-title').textContent = t.footer.title;
    $('contact-subtitle').textContent = t.footer.subtitle;
    $('contact-cta').textContent = t.footer.cta;
    $('quote-text').textContent = t.footer.quote;
    $('quote-author').textContent = t.footer.quoteAuthor;
    $('quote-role').textContent = t.footer.quoteRole;
    $('follow-label').textContent = t.footer.follow;
    $('copy-email').dataset.copy = c.email;
    $('copy-phone').dataset.copy = c.phone;
    $('footer-rights').textContent = `© ${new Date().getFullYear()} ${c.name}. ${t.footer.rights}`;
    $('footer-made').textContent = t.footer.made;

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          showToast(t.footer.copiedToast);
        } catch {
          showToast(btn.dataset.copy);
        }
      };
    });
  }

  function setupReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => observer.observe(el));
  }

  function setupActiveNav() {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const links = Array.from(document.querySelectorAll('#nav-links a'));
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY + 120;
        let current = 'home';
        for (const sec of sections) {
          if (sec.offsetTop <= y) current = sec.id;
        }
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
      },
      { passive: true }
    );
  }

  $('theme-toggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  $('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    localStorage.setItem('portfolio_lang', currentLang);
    render();
  });

  $('cta-print').addEventListener('click', () => window.print());

  const navLinks = $('nav-links');
  $('menu-toggle').addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navLinks.classList.remove('open')));

  applyTheme(currentTheme);
  render();
  setupReveals();
  setupActiveNav();
})();
