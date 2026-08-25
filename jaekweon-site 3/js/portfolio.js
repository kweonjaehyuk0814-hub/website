document.addEventListener('DOMContentLoaded', () => {
  const nodesEl = document.getElementById('year-nodes');
  const panelsEl = document.getElementById('year-panels');
  if (!nodesEl || !panelsEl) return;

  // chronological order for the chart itself, oldest to newest
  const chrono = [...WORKS].sort((a, b) => a.year - b.year);

  // build nodes
  chrono.forEach((y) => {
    const btn = document.createElement('button');
    btn.className = 'year-node' + (y.active && y.pieces.length ? ' has-work' : ' is-empty');
    btn.type = 'button';
    btn.dataset.year = y.year;
    btn.setAttribute('role', 'tab');
    btn.innerHTML = `<span class="year-dot" aria-hidden="true"></span><span class="year-label">${y.year}</span>`;
    if (!(y.active && y.pieces.length)){
      btn.disabled = true;
      btn.title = `${y.year} — in progress`;
    }
    nodesEl.appendChild(btn);
  });

  // build panels (only for years with work)
  const withWork = chrono.filter(y => y.active && y.pieces.length).sort((a,b) => b.year - a.year);

  withWork.forEach((y, panelIndex) => {
    const panel = document.createElement('div');
    panel.className = 'year-panel';
    panel.id = `panel-${y.year}`;
    panel.style.display = panelIndex === 0 ? 'block' : 'none';

    const heading = document.createElement('div');
    heading.className = 'year-panel-head';
    heading.innerHTML = `<h2>${y.year}</h2><span class="eyebrow">${y.pieces.length} work${y.pieces.length === 1 ? '' : 's'}</span>`;
    panel.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'work-grid';
    y.pieces.forEach((p, i) => {
      const catalog = `JK·${y.year}·${String(i + 1).padStart(2, '0')}`;
      const fig = document.createElement('figure');
      fig.className = 'work-item';
      fig.innerHTML = `
        <button class="work-thumb" type="button" data-src="${worksPath(y.year, p.file)}" data-title="${p.title}" data-medium="${p.medium}" data-size="${p.size}" data-year="${y.year}" data-catalog="${catalog}">
          <img src="${worksPath(y.year, p.file)}" alt="${p.title}, ${p.medium}, ${y.year}" loading="lazy">
        </button>
        <figcaption>
          <span class="work-title"><em>${p.title}</em>, ${y.year}</span>
          <span class="work-meta">${p.medium} &nbsp;·&nbsp; ${p.size}</span>
          <span class="work-catalog">${catalog}</span>
        </figcaption>`;
      grid.appendChild(fig);
    });
    panel.appendChild(grid);
    panelsEl.appendChild(panel);
  });

  // year switching
  const nodeButtons = nodesEl.querySelectorAll('.year-node');
  nodeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      const year = btn.dataset.year;
      nodeButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      document.querySelectorAll('.year-panel').forEach(p => {
        p.style.display = (p.id === `panel-${year}`) ? 'block' : 'none';
      });
    });
  });
  // mark first populated year active by default
  const firstActive = nodesEl.querySelector('.year-node.has-work');
  if (firstActive){
    // pick the most recent among has-work
    const activeNodes = [...nodesEl.querySelectorAll('.year-node.has-work')];
    const latest = activeNodes[activeNodes.length - 1];
    latest.classList.add('is-active');
  }

  // lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(btn){
    lightboxImg.src = btn.dataset.src;
    lightboxImg.alt = `${btn.dataset.title}, ${btn.dataset.medium}, ${btn.dataset.year}`;
    lightboxCap.innerHTML = `<em>${btn.dataset.title}</em>, ${btn.dataset.year} &nbsp;·&nbsp; ${btn.dataset.medium} &nbsp;·&nbsp; ${btn.dataset.size} &nbsp;·&nbsp; ${btn.dataset.catalog}`;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }
  function closeLightbox(){
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  panelsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.work-thumb');
    if (btn) openLightbox(btn);
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // ===== Digital works =====
  const digitalGrid = document.getElementById('digital-grid');
  const digitalCount = document.getElementById('digital-count');
  if (digitalGrid && typeof DIGITAL_WORKS !== 'undefined'){
    digitalCount.textContent = `${DIGITAL_WORKS.length} work${DIGITAL_WORKS.length === 1 ? '' : 's'}`;
    DIGITAL_WORKS.forEach((p, i) => {
      const catalog = `JK·DIG·${String(i + 1).padStart(2, '0')}`;
      const fig = document.createElement('figure');
      fig.className = 'work-item';
      fig.innerHTML = `
        <button class="work-thumb" type="button" data-src="${digitalPath(p.file)}" data-title="${p.title}" data-medium="${p.medium}" data-size="${p.date}" data-year="" data-catalog="${catalog}">
          <img src="${digitalPath(p.file)}" alt="${p.title}, ${p.medium}" loading="lazy">
        </button>
        <figcaption>
          <span class="work-title">${p.title}</span>
          <span class="work-meta">${p.medium} &nbsp;·&nbsp; ${p.date}</span>
          <span class="work-catalog">${catalog}</span>
        </figcaption>`;
      digitalGrid.appendChild(fig);
    });
    digitalGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.work-thumb');
      if (btn) openDigitalLightbox(btn);
    });
  }
  function openDigitalLightbox(btn){
    lightboxImg.src = btn.dataset.src;
    lightboxImg.alt = `${btn.dataset.title}, ${btn.dataset.medium}`;
    lightboxCap.innerHTML = `<em>${btn.dataset.title}</em> &nbsp;·&nbsp; ${btn.dataset.medium} &nbsp;·&nbsp; ${btn.dataset.size} &nbsp;·&nbsp; ${btn.dataset.catalog}`;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  // ===== Category toggle =====
  const categoryBtns = document.querySelectorAll('.category-btn');
  const paintingsPanel = document.getElementById('category-paintings');
  const digitalPanel = document.getElementById('category-digital');

  function setCategory(cat){
    categoryBtns.forEach(b => {
      const active = b.dataset.category === cat;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    paintingsPanel.style.display = cat === 'paintings' ? 'block' : 'none';
    digitalPanel.style.display = cat === 'digital' ? 'block' : 'none';
  }

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category));
  });

  // Honor ?category=digital in the URL (used by homepage link)
  const params = new URLSearchParams(window.location.search);
  if (params.get('category') === 'digital'){
    setCategory('digital');
  }
});
