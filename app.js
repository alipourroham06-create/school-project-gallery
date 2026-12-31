(() => {
  const projects = Array.isArray(window.schoolProjects) ? window.schoolProjects : [];
  const grid = document.getElementById('project-grid');
  const search = document.getElementById('search');
  const empty = document.getElementById('empty');
  const count = document.getElementById('count');
  const dialog = document.getElementById('project-dialog');
  const labels = { science: 'علوم', technology: 'فناوری', art: 'هنر', environment: 'محیط‌زیست' };
  let filter = 'all';

  function safeLink(value) {
    if (!value || typeof value !== 'string') return '';
    try {
      const url = new URL(value, document.baseURI);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }

  function openProject(project) {
    const category = labels[project.category] ? project.category : 'science';
    const icon = document.getElementById('dialog-icon');
    icon.textContent = project.icon || '✨';
    icon.className = `dialog-icon ${category}`;
    document.getElementById('dialog-category').textContent = labels[category];
    document.getElementById('dialog-title').textContent = project.title || 'پروژه';
    document.getElementById('dialog-meta').textContent = [project.grade, project.team].filter(Boolean).join(' · ');
    document.getElementById('dialog-description').textContent = project.description || project.summary || '';
    const link = document.getElementById('dialog-link');
    const href = safeLink(project.url);
    link.hidden = !href;
    if (href) {
      link.href = href;
      link.target = new URL(href).origin === location.origin ? '_self' : '_blank';
      link.rel = link.target === '_blank' ? 'noopener noreferrer' : '';
    } else {
      link.removeAttribute('href');
    }
    document.getElementById('demo-note').hidden = Boolean(href);
    dialog.showModal();
  }

  function makeCard(project) {
    const category = labels[project.category] ? project.category : 'science';
    const card = document.createElement('article');
    card.className = 'card';
    const cover = document.createElement('div');
    cover.className = `cover ${category}`;
    cover.setAttribute('aria-hidden', 'true');
    const emoji = document.createElement('span');
    emoji.textContent = project.icon || '✨';
    cover.append(emoji);

    const info = document.createElement('div');
    info.className = 'info';
    const meta = document.createElement('div');
    meta.className = 'card-meta';
    const tag = document.createElement('span');
    tag.className = 'category';
    tag.textContent = labels[category];
    const grade = document.createElement('span');
    grade.className = 'grade';
    grade.textContent = project.grade || 'مدرسه';
    meta.append(tag, grade);
    const title = document.createElement('h3');
    title.textContent = project.title || 'پروژه‌ی تازه';
    const summary = document.createElement('p');
    summary.className = 'summary';
    summary.textContent = project.summary || '';
    const bottom = document.createElement('div');
    bottom.className = 'card-bottom';
    const team = document.createElement('span');
    team.className = 'team';
    team.textContent = project.team || 'دانش‌آموزان';
    const button = document.createElement('button');
    button.className = 'details';
    button.type = 'button';
    button.textContent = 'جزئیات پروژه ←';
    button.addEventListener('click', () => openProject(project));
    bottom.append(team, button);
    info.append(meta, title, summary, bottom);
    card.append(cover, info);
    return card;
  }

  function render() {
    const query = search.value.trim().toLocaleLowerCase('fa');
    const shown = projects.filter((project) => {
      const categoryMatch = filter === 'all' || project.category === filter;
      const text = [project.title, project.summary, project.description, project.grade, project.team, labels[project.category]]
        .filter(Boolean).join(' ').toLocaleLowerCase('fa');
      return categoryMatch && text.includes(query);
    });
    grid.replaceChildren(...shown.map(makeCard));
    empty.hidden = shown.length > 0;
    count.textContent = `${shown.length} پروژه`;
  }

  document.querySelectorAll('.filter').forEach((button) => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      document.querySelectorAll('.filter').forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      render();
    });
  });
  search.addEventListener('input', render);
  document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  render();
})();
