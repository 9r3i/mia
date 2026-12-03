const AppHTML={
  basicUI:`
  <div class="app-shell">
    
    <!-- Pure CSS Modal Toggle -->
    <input type="checkbox" id="confirm-modal-toggle" class="modal-toggle" />
        
    <!-- Pure CSS Danger Modal Toggle -->
    <input type="checkbox" id="danger-modal-toggle" class="modal-toggle" />
    
    <!-- Full-Cover Smooth App Loader -->
    <div class="app-loader app-loader-fadeout" role="status" aria-live="polite">
      <div class="loader-content">
        <div class="loader-ring">
          <div class="loader-core"></div>
        </div>
        <span class="loader-text">Loading...</span>
      </div>
    </div>
    
    <!-- Top Header -->
    <header class="app-header">
      <h1>MyApp</h1>
      <div class="avatar">JD</div>
    </header>

    <main class="app-content">

      <article class="card">
        <div class="card-top">
          <div class="card-info">
            <h3>Client Feedback</h3>
            <p>Summarize notes from Tuesday call</p>
          </div>
          <span class="badge">Pending</span>
        </div>
        <div class="card-actions">
          <label for="confirm-modal-toggle" class="btn btn-confirm">Confirm</label>
        </div>
      </article>

    </main>

    <!-- Fixed Bottom Navigation Buttons -->
    <nav class="bottom-nav" aria-label="Primary Navigation">
      <button class="nav-btn active" type="button">
        <svg viewBox="0 0 24 24">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        <span>Home</span>
      </button>

      <button class="nav-btn" type="button">
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
        <span>Apps</span>
      </button>

      <button class="nav-btn-primary" type="button" aria-label="Add New">
        <svg viewBox="0 0 24 24">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>

      <button class="nav-btn" type="button">
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        <span>Settings</span>
      </button>

      <button class="nav-btn" type="button">
        <svg viewBox="0 0 24 24">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        <span>Profile</span>
      </button>
    </nav>

    <!-- Pure CSS Confirmation Modal Dialog -->
    <div class="modal-layer modal-confirm-layer" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <label for="confirm-modal-toggle" class="modal-backdrop" aria-label="Close modal"></label>

      <div class="modal-box">
        <div class="modal-icon">
          <svg viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h3 id="confirm-modal-title" class="modal-title">Confirm Action?</h3>
        <p class="modal-desc" id="confirm-modal-desc">
          Are you sure you want to proceed and confirm this item? This action will update your current status.
        </p>

        <div class="modal-actions">
          <label for="confirm-modal-toggle" class="btn btn-outline">Cancel</label>
          <label for="confirm-modal-toggle" class="btn btn-confirm">Yes, Confirm</label>
        </div>
      </div>
    </div>
        
    <!-- Pure CSS Danger / Delete Confirmation Modal -->
    <div class="modal-layer modal-danger-layer" role="dialog" aria-modal="true" aria-labelledby="danger-modal-title">
      <label for="danger-modal-toggle" class="modal-backdrop" aria-label="Close modal"></label>

      <div class="modal-box">
        <div class="modal-icon modal-icon-danger">
          <svg viewBox="0 0 24 24">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </div>

        <h3 id="danger-modal-title" class="modal-title">Delete or Decline Item?</h3>
        <p class="modal-desc" id="danger-modal-desc">
          This action cannot be undone. Are you sure you want to permanently remove or decline this entry?
        </p>

        <div class="modal-actions">
          <label for="danger-modal-toggle" class="btn btn-outline">Keep It</label>
          <label for="danger-modal-toggle" class="btn btn-danger">Yes, Delete</label>
        </div>
        
      </div>
    </div>


  </div>

  `,
};
