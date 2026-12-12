let allPosts = [];

// Format "2026-12-09" + "14:29" -> "Dec 9, 2026 · 14:29"
function formatDateTime(dateStr, timeStr) {
  if (!dateStr) return '';
  const dateObj = new Date(`${dateStr}T${timeStr || '00:00'}`);
  const formattedDate = isNaN(dateObj)
    ? dateStr
    : dateObj.toLocaleDateString('en-US', {
      weekday:'long',
      year:'numeric',
      month:'long',
      day:'numeric',
      hour:'numeric',
      minute:'numeric',
    });
  return formattedDate;
}

// Strip HTML tags for clean card previews
function getPlainExcerpt(htmlContent) {
  const temp = document.createElement('div');
  temp.innerHTML = htmlContent || '';
  return (temp.textContent || temp.innerText || '').replace(/\s+/g, ' ').trim();
}

// Preserve paragraphs and <pre> code blocks cleanly
function formatPostBody(rawContent) {
  if (!rawContent) return '';
  const normalized = rawContent.replace(/\r\n/g, '\n').trim();
  const blocks = normalized.split(/\n{2,}/);

  return blocks
    .map((block) => {
      if (block.trim().startsWith('<pre>')) {
        return block;
      }
      return `<p>${block}</p>`;
    })
    .join('');
}

function openPostModal(post) {
  modalMeta.textContent = `Authored by ${post.author || '9r3i'} on ${formatDateTime(post.date, post.time)}`;
  modalTitle.textContent = post.title;

  if (post.picture) {
    modalImage.src = post.picture;
    modalImage.alt = post.title;
    modalImageWrap.hidden = false;
  } else {
    modalImageWrap.hidden = true;
  }

  modalContent.innerHTML = formatPostBody(post.content);
  postModal.showModal();
  document.body.style.overflow = 'hidden';
  setTimeout(()=>{
    if(typeof hljs!=='undefined'&&hljs&&hljs.highlightAll){
      hljs.highlightAll();
    }
  },100);
}

function closePostModal() {
  postModal.close();
  document.body.style.overflow = '';
}

function renderPosts(posts, isFiltered = false) {
  featuredContainer.innerHTML = '';
  postsGrid.innerHTML = '';

  if (!posts.length) {
    featuredContainer.hidden = true;
    statusMessage.hidden = false;
    statusMessage.textContent = 'No matching posts found.';
    return;
  }

  statusMessage.hidden = true;

  // Show newest post as wide featured card when not searching
  const gridPosts = isFiltered ? posts : posts.slice(1);
  if (!isFiltered && posts[0]) {
    const latest = posts[0];
    featuredContainer.hidden = false;
    featuredContainer.innerHTML = `
      <article class="featured-card" tabindex="0">
        <img src="${latest.picture || ''}" alt="${latest.title}" loading="lazy" />
        <div class="featured-body">
          <span class="badge">Latest Post</span>
          <div class="meta-text">Authored by ${latest.author || '9r3i'} on ${formatDateTime(latest.date, latest.time)}</div>
          <h2>${latest.title}</h2>
          <p class="card-excerpt">${getPlainExcerpt(latest.content)}</p>
          <span class="read-more">Read full entry &rarr;</span>
        </div>
      </article>
    `;
    featuredContainer.querySelector('.featured-card').addEventListener('click', () => location.assign('#post/'+latest.id));
  } else {
    featuredContainer.hidden = true;
  }

  gridPosts.forEach((post) => {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.tabIndex = 0;
    card.innerHTML = `
      ${post.picture ? `<img class="card-thumb" src="${post.picture}" alt="${post.title}" loading="lazy" />` : ''}
      <div class="card-content">
        <div class="meta-text">${formatDateTime(post.date, post.time)}</div>
        <h3 class="card-title">${post.title}</h3>
        <p class="card-excerpt">${getPlainExcerpt(post.content)}</p>
        <span class="read-more">Read more &rarr;</span>
      </div>
    `;
    card.addEventListener('click', () => location.assign('#post/'+post.id));
    postsGrid.appendChild(card);
  });

  window.onpopstate=()=>{
    blogRoute();
  }
  blogRoute();
}

async function blogInit(API_URL) {
  blogLink();
  document.body.innerHTML=blogLayer();
  blogWapper();
  const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', !isDark ? 'light' : 'dark');
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);

    const data = await response.json();
    // Handle both array and Firebase object maps, filtering out null entries
    const list = Array.isArray(data) ? data : Object.values(data || {});
    allPosts = list
      .filter(Boolean)
      .sort((a, b) => {
        const dateA = new Date(`${a.date}T${a.time || '00:00'}`);
        const dateB = new Date(`${b.date}T${b.time || '00:00'}`);
        return dateB - dateA;
      });
    
    let publishedPosts=blogFilterPosts(allPosts);
    renderPosts(publishedPosts);
  } catch (err) {
    statusMessage.textContent = 'Unable to load blog posts right now. Please try again later.';
    console.error(err);
  }
}

function blogWapper(){
  
const featuredContainer = document.getElementById('featuredContainer');
const postsGrid = document.getElementById('postsGrid');
const statusMessage = document.getElementById('statusMessage');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');
const resetHome = document.getElementById('resetHome');

const postModal = document.getElementById('postModal');
const closeModal = document.getElementById('closeModal');
const modalMeta = document.getElementById('modalMeta');
const modalTitle = document.getElementById('modalTitle');
const modalImageWrap = document.getElementById('modalImageWrap');
const modalImage = document.getElementById('modalImage');
const modalContent = document.getElementById('modalContent');
  

// Search filter
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) {
    renderPosts(allPosts, false);
    return;
  }
  const filtered = allPosts.filter(
    (p) =>
      (p.title && p.title.toLowerCase().includes(query)) ||
      (p.content && p.content.toLowerCase().includes(query))
  );
  renderPosts(filtered, true);
});

// Reset search on brand click
resetHome.addEventListener('click', (e) => {
  e.preventDefault();
  searchInput.value = '';
  renderPosts(allPosts, false);
});

// Theme toggle
themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
});

// Modal close handlers
closeModal.addEventListener('click', e => history.go(-1));
postModal.addEventListener('click', (e) => {
  if (e.target === postModal) history.go(-1);
});
}

function blogLayer(){
  return `
  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand" id="resetHome">9r3i<span>\\blog</span></a>
      <div class="header-actions">
        <div class="search-box">
          <input type="search" id="searchInput" placeholder="Search posts..." aria-label="Search posts" />
        </div>
        <button id="themeToggle" class="icon-btn" aria-label="Toggle dark mode" title="Toggle theme">
          ◐
        </button>
      </div>
    </div>
  </header>

  <main class="container">
    <section class="intro-banner">
      <p class="eyebrow">Thoughts, Code & Reflections</p>
      <h1>The sly eagle doesn't kill at whim.</h1>
    </section>

    <div id="statusMessage" class="status-message">Loading posts...</div>

    <!-- Latest Post Featured Hero -->
    <section id="featuredContainer" class="featured-section" hidden></section>

    <!-- Remaining Posts Grid -->
    <section id="postsGrid" class="posts-grid"></section>
  </main>

  <!-- Full Post Reader Modal -->
  <dialog id="postModal" class="post-modal">
    <div class="modal-wrapper">
      <div class="modal-top-bar">
        <span id="modalMeta" class="meta-text"></span>
        <button id="closeModal" class="close-btn" aria-label="Close post">&times;</button>
      </div>
      <article class="modal-article">
        <h2 id="modalTitle" class="modal-title"></h2>
        <div id="modalImageWrap" class="modal-image-wrap">
          <img id="modalImage" src="" alt="" />
        </div>
        <div id="modalContent" class="modal-body"></div>
      </article>
    </div>
  </dialog>

  <footer class="site-footer">
    <div class="container">
      <p>&copy; 2026 &ndash; Powered by 9r3i</p>
    </div>
  </footer>
`;
}

function blogRoute(){
  let path=location.hash.substr(1),
  page=path.match(/^post\/(\d+)$/);
  if(page){
    let post=allPosts.find(v=>v.id==page[1]);
    if(post){
      return openPostModal(post);
    }
  }
  closePostModal();
}

function blogLink(){
  let links=[
    'https://googleapis.com',
    'https://gstatic.com',
    'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap',
  ],
  xori=[
    'https://gstatic.com',
  ],
  pre=[
    'https://googleapis.com',
    'https://gstatic.com',
  ];
  for(let link of links){
    let el=document.createElement('link');
    el.href=link;
    el.rel=pre.includes(link)?'preconnect':'stylesheet';
    if(xori.includes(link)){
      el.setAttribute('crossorigin','');
    }
    document.head.append(el);
  }
}

function blogFilterPosts(posts){
  let res=[];
  for(let post of posts){
    let dt=new Date(post.date+' '+post.time);
    if(dt.getTime()>Date.now()){continue;}
    res.push(post);
  }
  return res;
}


