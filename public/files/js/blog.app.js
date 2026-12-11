class BlogApp {
  constructor(endpoint) {
    this.endpoint = endpoint;
    this.posts = [];
    this.root = document.getElementById('app') || document.body;
    this.init();
  }

  init() {
    document.body.innerHTML='';
    this.injectFontPreconnects();
    this.buildShell();
    this.bindEvents();
    this.fetchPosts();
  }

  injectFontPreconnects() {
    const origins = [
      { href: 'https://googleapis.com' },
      { href: 'https://gstatic.com', crossorigin: '' }
    ];
    origins.forEach(({ href, crossorigin }) => {
      if (!document.querySelector(`link[rel="preconnect"][href="${href}"]`)) {
        const link = this.el('link', '', { rel: 'preconnect', href });
        if (crossorigin !== undefined) link.setAttribute('crossorigin', crossorigin);
        document.head.appendChild(link);
      }
    });
  }

  el(tag, className, attrs = {}) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    Object.entries(attrs).forEach(([key, val]) => node.setAttribute(key, val));
    return node;
  }

  buildShell() {
    this.root.innerHTML = '';

    // Header
    const header = this.el('header', 'blog-header');
    const headerInner = this.el('div', 'header-inner');

    const brandWrap = this.el('div');
    const brandTitle = this.el('h1', 'brand-title');
    brandTitle.textContent = '9r3i Journal';
    brandTitle.addEventListener('click', () => {
      this.searchInput.value = '';
      this.renderPosts(this.posts);
    });

    const brandSub = this.el('p', 'brand-sub');
    brandSub.textContent = 'Thoughts, code, and reflections';
    brandWrap.append(brandTitle, brandSub);

    this.searchInput = this.el('input', 'search-input', {
      type: 'search',
      placeholder: 'Search articles...',
      'aria-label': 'Search articles'
    });

    headerInner.append(brandWrap, this.searchInput);
    header.appendChild(headerInner);

    // Main Content Area
    this.main = this.el('main', 'blog-main');
    this.statusBox = this.el('div', 'status-msg');
    this.statusBox.textContent = 'Loading posts...';

    this.featuredSlot = this.el('section');
    this.gridSlot = this.el('section', 'posts-grid');
    this.main.append(this.statusBox, this.featuredSlot, this.gridSlot);

    // Reader Modal
    this.modalOverlay = this.el('div', 'modal-overlay', { role: 'dialog', 'aria-modal': 'true' });
    this.modalArticle = this.el('article', 'modal-article');
    this.modalOverlay.appendChild(this.modalArticle);

    // Footer
    const footer = this.el('footer', 'blog-footer');
    footer.textContent = `© ${new Date().getFullYear()} 9r3i — Built with Vanilla JS & CSS`;

    this.root.append(header, this.main, this.modalOverlay, footer);
  }

  bindEvents() {
    this.searchInput.addEventListener('input', (e) => {
      const term = e.target.value.trim().toLowerCase();
      const filtered = this.posts.filter((post) => {
        const title = (post.title || '').toLowerCase();
        const plainBody = this.stripHtml(post.content || '').toLowerCase();
        return title.includes(term) || plainBody.includes(term);
      });
      this.renderPosts(filtered, term.length > 0);
    });

    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) this.closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modalOverlay.classList.contains('open')) {
        this.closeModal();
      }
    });
  }

  async fetchPosts() {
    try {
      const response = await fetch(this.endpoint);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      const rawList = Array.isArray(data) ? data : Object.values(data || {});
      this.posts = rawList
        .filter(Boolean)
        .sort((a, b) => {
          const dateA = new Date(`${a.date}T${a.time || '00:00'}`);
          const dateB = new Date(`${b.date}T${b.time || '00:00'}`);
          return dateB - dateA;
        });

      this.statusBox.style.display = 'none';
      this.renderPosts(this.posts);
    } catch (err) {
      this.statusBox.textContent = 'Unable to load posts right now. Please try again later.';
      console.error(err);
    }
  }

  formatDate(dateStr, timeStr) {
    if (!dateStr) return '';
    const parsed = new Date(`${dateStr}T${timeStr || '00:00'}`);
    if (Number.isNaN(parsed.getTime())) return `${dateStr} ${timeStr || ''}`.trim();
    return parsed.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }) + (timeStr ? ` • ${timeStr}` : '');
  }

  stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim();
  }

  formatContentHtml(raw) {
    if (!raw) return '';
    const blocks = raw.replace(/\r\n/g, '\n').trim().split(/\n{2,}/);
    return blocks
      .map((block) => {
        if (block.trim().startsWith('<pre')) return block;
        return `<p>${block.replace(/\n/g, '<br>')}</p>`;
      })
      .join('');
  }

  renderPosts(list, isSearching = false) {
    this.featuredSlot.innerHTML = '';
    this.gridSlot.innerHTML = '';

    if (!list.length) {
      this.statusBox.style.display = 'block';
      this.statusBox.textContent = 'No matching posts found.';
      return;
    }

    this.statusBox.style.display = 'none';

    const gridPosts = isSearching ? list : list.slice(1);
    if (!isSearching && list[0]) {
      this.featuredSlot.appendChild(this.createFeaturedCard(list[0]));
    }

    gridPosts.forEach((post) => {
      this.gridSlot.appendChild(this.createPostCard(post));
    });
  }

  createFeaturedCard(post) {
    const card = this.el('article', 'featured-card');

    const img = this.el('img', 'featured-img', {
      src: post.picture || '',
      alt: post.title || 'Featured post image',
      loading: 'lazy'
    });

    const body = this.el('div', 'featured-body');
    const badge = this.el('span', 'badge');
    badge.textContent = 'Latest Post';

    const meta = this.el('div', 'post-meta');
    meta.textContent = `By ${post.author || 'Author'} • ${this.formatDate(post.date, post.time)}`;

    const title = this.el('h2', 'featured-title');
    title.textContent = post.title;

    const excerpt = this.el('p', 'card-excerpt');
    excerpt.textContent = this.stripHtml(post.content);

    const cta = this.el('span', 'read-more');
    cta.textContent = 'Read full article →';

    body.append(badge, meta, title, excerpt, cta);
    card.append(img, body);
    card.addEventListener('click', () => this.openModal(post));
    return card;
  }

  createPostCard(post) {
    const card = this.el('article', 'post-card');

    if (post.picture) {
      const img = this.el('img', 'card-img', {
        src: post.picture,
        alt: post.title || 'Post cover',
        loading: 'lazy'
      });
      card.appendChild(img);
    }

    const body = this.el('div', 'card-body');

    const meta = this.el('div', 'post-meta');
    meta.textContent = `${post.author || 'Author'} • ${this.formatDate(post.date, post.time)}`;

    const title = this.el('h3', 'card-title');
    title.textContent = post.title;

    const excerpt = this.el('p', 'card-excerpt');
    excerpt.textContent = this.stripHtml(post.content);

    const cta = this.el('span', 'read-more');
    cta.textContent = 'Read more →';

    body.append(meta, title, excerpt, cta);
    card.appendChild(body);
    card.addEventListener('click', () => this.openModal(post));
    return card;
  }

  openModal(post) {
    this.modalArticle.innerHTML = '';

    const closeBtn = this.el('button', 'modal-close', {
      type: 'button',
      'aria-label': 'Close article'
    });
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', () => this.closeModal());

    if (post.picture) {
      const hero = this.el('img', 'modal-hero', {
        src: post.picture,
        alt: post.title || 'Cover image'
      });
      this.modalArticle.appendChild(hero);
    }

    const wrap = this.el('div', 'modal-content-wrap');

    const meta = this.el('div', 'post-meta');
    meta.textContent = `Written by ${post.author || 'Author'} • ${this.formatDate(post.date, post.time)}`;

    const title = this.el('h2', 'modal-title');
    title.textContent = post.title;

    const content = this.el('div', 'modal-body');
    content.innerHTML = this.formatContentHtml(post.content);

    wrap.append(meta, title, content);
    this.modalArticle.append(closeBtn, wrap);

    this.modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

new BlogApp('https://loginspacex-default-rtdb.asia-southeast1.firebasedatabase.app/public/posts.json');


