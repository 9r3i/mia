`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>9r3i — Personal Journal & Notes</title>
  <link rel="preconnect" href="https://googleapis.com" />
  <link rel="preconnect" href="https://gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a href="#" class="brand" id="resetHome">9r3i<span>.blog</span></a>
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
      <p>&copy; 2026 9r3i. Powered by JSON feed.</p>
    </div>
  </footer>

  <script src="app.js"></script>
</body>
</html>
`;
