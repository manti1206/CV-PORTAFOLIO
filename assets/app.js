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
      btn.setAttribute(
        'aria-label',
        currentTheme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'
      );
    }
  }

  function renderProjects(t) {
    const grid = $('projects-grid');
    if (!grid) return;
    const filtered =
      currentFilter === 'all'
        ? t.projects
        : t.projects.filter((p) => p.categories.includes(currentFilter));

    grid.innerHTML = filtered
      .map((p) => {
        const tagsHtml = p.tags.map((tag) => `<span class="tag neutral">${escapeHtml(tag)}</span>`).join('');
        const linksHtml = p.links
          .map((link) =>
            link.url
              ? `<a class="project-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`
              : `<span class="project-link muted">${escapeHtml(link.label)}</span>`
          )
          .join('');
        return `
          <article class="project-card">
            <div>
              <span class="project-badge">${escapeHtml(p.badge)}</span>
              <h3 class="project-title">${escapeHtml(p.title)}</h3>
              <p class="project-desc">${escapeHtml(p.description)}</p>
              <div class="tag-row">${tagsHtml}</div>
            </div>
            <div class="project-footer">${linksHtml}</div>
          </article>`;
      })
      .join('');
  }

  function renderFilters(t) {
    const bar = $('projects-filters');
    if (!bar) return;
    bar.innerHTML = t.sections.projectsFilters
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
    $('nav-about').textContent = t.nav.about;
    $('nav-experience').textContent = t.nav.experience;
    $('nav-projects').textContent = t.nav.projects;
    $('nav-skills').textContent = t.nav.skills;
    $('nav-education').textContent = t.nav.education;
    $('nav-contact').textContent = t.nav.contact;
    $('print-btn-label').textContent = t.nav.print;

    // Hero
    $('hero-badge').textContent = t.hero.badge;
    $('hero-role').textContent = t.hero.role;
    $('hero-subtitle').textContent = t.hero.subtitle;
    $('hero-summary').textContent = t.hero.summary;
    $('cta-projects').textContent = t.hero.ctaPrimary;
    $('cta-print').textContent = t.hero.ctaSecondary;
    $('cta-contact').textContent = t.hero.ctaContact;
    $('print-contact-line').textContent = `${c.phone}  |  ${c.email}  |  ${c.websiteLabel}  |  ${c.githubLabel}  |  ${c.location}`;

    // Metrics
    $('metrics-grid').innerHTML = t.metrics
      .map(
        (m) => `
        <div class="metric-card">
          <div class="metric-value">${escapeHtml(m.value)}</div>
          <div class="metric-label">${escapeHtml(m.label)}</div>
          <div class="metric-detail">${escapeHtml(m.detail)}</div>
        </div>`
      )
      .join('');

    // Section headers
    $('about-tag').textContent = t.sections.aboutTag;
    $('about-title').textContent = t.sections.aboutTitle;
    $('about-body').innerHTML = t.sections.aboutBody.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    $('about-highlights').innerHTML = t.sections.aboutHighlights
      .map(
        (h) => `
        <li>
          <span class="highlight-label">${escapeHtml(h.label)}</span>
          <span class="highlight-value">${escapeHtml(h.value)}</span>
        </li>`
      )
      .join('');

    // Experience
    $('exp-tag').textContent = t.sections.experienceTag;
    $('exp-title').textContent = t.sections.experienceTitle;
    $('experience-list').innerHTML = t.experience
      .map(
        (e) => `
        <article class="exp-card ${e.current ? 'current' : ''}">
          <div class="exp-header">
            <div>
              <h3 class="exp-role">${escapeHtml(e.role)}</h3>
              <p class="exp-company">${escapeHtml(e.company)}</p>
            </div>
            <div class="exp-meta">
              <span>${escapeHtml(e.period)}</span>
              <span>${escapeHtml(e.location)}</span>
            </div>
          </div>
          <ul class="exp-bullets">
            ${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
          </ul>
          <div class="tag-row">
            ${e.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');

    // Projects
    $('projects-tag').textContent = t.sections.projectsTag;
    $('projects-title').textContent = t.sections.projectsTitle;
    renderFilters(t);
    renderProjects(t);

    // Skills
    $('skills-tag').textContent = t.sections.skillsTag;
    $('skills-title').textContent = t.sections.skillsTitle;
    $('skills-grid').innerHTML = t.skillGroups
      .map(
        (g) => `
        <div class="card skill-group">
          <h3>${escapeHtml(g.title)}</h3>
          <div class="tag-row">
            ${g.items.map((item) => `<span class="tag neutral">${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>`
      )
      .join('');

    // Education, languages, courses
    $('edu-tag').textContent = t.sections.educationTag;
    $('edu-title').textContent = t.sections.educationTitle;
    $('edu-card-title').textContent = currentLang === 'es' ? 'Formación Académica' : 'Academic Degree';
    $('lang-card-title').textContent = currentLang === 'es' ? 'Idiomas' : 'Languages';
    $('courses-card-title').textContent = currentLang === 'es' ? 'Cursos Complementarios' : 'Additional Courses';

    $('education-list').innerHTML = t.education
      .map(
        (ed) => `
        <div class="edu-item">
          <h4>${escapeHtml(ed.title)}</h4>
          <p class="edu-inst">${escapeHtml(ed.institution)}</p>
          <p class="edu-meta">${escapeHtml(ed.period)} · ${escapeHtml(ed.detail)}</p>
        </div>`
      )
      .join('');

    $('languages-list').innerHTML = t.languages
      .map(
        (lang) => `
        <div class="lang-row">
          <div class="lang-label">
            <span>${escapeHtml(lang.name)}</span>
            <span style="color: var(--text-muted)">${escapeHtml(lang.level)}</span>
          </div>
          <div class="lang-bar"><div class="lang-fill" style="width: ${Number(lang.pct)}%"></div></div>
        </div>`
      )
      .join('');

    $('courses-list').innerHTML = t.courses.map((course) => `<li>${escapeHtml(course)}</li>`).join('');

    // Contact
    $('contact-tag').textContent = t.sections.contactTag;
    $('contact-title').textContent = t.sections.contactTitle;
    $('contact-subtitle').textContent = t.sections.contactSubtitle;
    $('contact-grid').innerHTML = t.contactCards
      .map(
        (item) => `
        <div class="contact-card">
          <div>
            <span class="contact-label">${escapeHtml(item.label)}</span>
            <a class="contact-value" href="${escapeHtml(item.href)}" ${item.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(item.value)}</a>
          </div>
          ${
            item.copyable
              ? `<button type="button" class="icon-btn no-print" data-copy="${escapeHtml(item.value)}">${escapeHtml(t.sections.copyLabel)}</button>`
              : `<a class="icon-btn no-print" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">↗</a>`
          }
        </div>`
      )
      .join('');

    $('contact-grid').querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          showToast(t.sections.copiedToast);
        } catch {
          showToast(btn.dataset.copy);
        }
      });
    });

    // Footer
    $('footer-copy').textContent = `© ${new Date().getFullYear()} ${c.name} · ${c.location}`;
    $('footer-note').textContent = t.sections.footerText;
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

  // Event bindings
  $('theme-toggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  $('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    localStorage.setItem('portfolio_lang', currentLang);
    render();
  });

  $('print-btn').addEventListener('click', () => window.print());
  $('cta-print').addEventListener('click', () => window.print());

  const navLinks = $('nav-links');
  $('menu-toggle').addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Init
  applyTheme(currentTheme);
  render();
  setupReveals();
})();
