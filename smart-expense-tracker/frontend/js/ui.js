// Frontend UI Manager
const UI = {
  // Toasts
  showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '🔔';
    if (type === 'success') icon = '✅';
    if (type === 'danger') icon = '❌';
    if (type === 'warning') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span> <span style="font-weight:500;">${message}</span>`;
    container.appendChild(toast);

    // Slide out after 3.5s
    setTimeout(() => {
      toast.style.transform = 'translateX(120%)';
      toast.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  },

  // Loader Spinner
  showLoading() {
    let overlay = document.querySelector('.loading-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'loading-overlay';
      overlay.innerHTML = '<div class="spinner"></div>';
      document.body.appendChild(overlay);
    }
    overlay.classList.add('active');
  },

  hideLoading() {
    const overlay = document.querySelector('.loading-overlay');
    if (overlay) overlay.classList.remove('active');
  },

  // Shared UI layouts loader
  renderSidebarAndNavbar() {
    const sidebarContainer = document.getElementById('sidebar-container');
    const navbarContainer = document.getElementById('navbar-container');
    
    const user = Auth.getCurrentUser();
    const displayName = user ? user.displayName : 'Guest User';

    // Highlight active sidebar item
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (sidebarContainer) {
      sidebarContainer.innerHTML = `
        <aside class="sidebar">
          <div class="logo" style="margin-bottom:16px;">
            <div class="logo-icon">S</div>
            SmartTracker
          </div>
          <ul class="sidebar-menu">
            <li class="sidebar-item ${currentPage === 'dashboard.html' ? 'active' : ''}">
              <a href="dashboard.html">📊 Dashboard</a>
            </li>
            <li class="sidebar-item ${currentPage === 'add-expense.html' ? 'active' : ''}">
              <a href="add-expense.html">💸 Add Expense</a>
            </li>
            <li class="sidebar-item ${currentPage === 'add-income.html' ? 'active' : ''}">
              <a href="add-income.html">💰 Add Income</a>
            </li>
            <li class="sidebar-item ${currentPage === 'reports.html' ? 'active' : ''}">
              <a href="reports.html">📈 Reports & Charts</a>
            </li>
            <li class="sidebar-item ${currentPage === 'budget.html' ? 'active' : ''}">
              <a href="budget.html">🎯 Budget Planner</a>
            </li>
            <li class="sidebar-item ${currentPage === 'profile.html' ? 'active' : ''}">
              <a href="profile.html">👤 My Profile</a>
            </li>
            <li class="sidebar-item ${currentPage === 'settings.html' ? 'active' : ''}">
              <a href="settings.html">⚙️ Settings</a>
            </li>
          </ul>
          <div style="margin-top:auto; padding: 0 16px;">
            <button class="btn btn-secondary" id="logout-btn" style="width:100%;">🚪 Log Out</button>
          </div>
        </aside>
      `;

      document.getElementById('logout-btn')?.addEventListener('click', () => Auth.logout());
    }

    if (navbarContainer) {
      navbarContainer.innerHTML = `
        <nav class="navbar" style="width:100%; border-bottom:1px solid var(--border-color); background: var(--bg-card); display:flex; align-items:center; justify-content:space-between; padding:16px 32px;">
          <div class="burger-menu" id="burger-toggle" style="margin-right:16px;">
            <div class="burger-bar" style="margin-bottom:4px; height:3px; background:var(--text-main); width:20px;"></div>
            <div class="burger-bar" style="margin-bottom:4px; height:3px; background:var(--text-main); width:20px;"></div>
            <div class="burger-bar" style="height:3px; background:var(--text-main); width:20px;"></div>
          </div>
          <h2 style="font-size: 20px; font-family: var(--font-heading); flex:1;">Smart Expense Tracker</h2>
          <div style="display:flex; align-items:center; gap: 16px;">
            <span style="font-weight: 500; font-size: 14px;">Hi, ${displayName}</span>
            <div style="width: 36px; height: 36px; border-radius:50%; background: var(--primary); color:white; display:flex; align-items:center; justify-content:center; font-weight:700; font-family:var(--font-heading);">
              ${displayName.charAt(0).toUpperCase()}
            </div>
          </div>
        </nav>
      `;

      // Setup mobile burger toggle click listener
      document.getElementById('burger-toggle')?.addEventListener('click', () => {
        document.querySelector('.sidebar')?.classList.toggle('active');
      });
    }
  }
};

// Initialize layouts on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  UI.renderSidebarAndNavbar();
});
