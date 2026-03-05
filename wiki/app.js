// ===== Navigation =====
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function navigateTo(pageId) {
  // Update pages
  pages.forEach(page => page.classList.remove('active'));
  const targetPage = document.getElementById('page-' + pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Update nav links
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Close mobile sidebar
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');

  // Scroll to top
  window.scrollTo(0, 0);

  // Update URL hash
  history.pushState(null, '', '#' + pageId);
}

// Click handlers for nav links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(link.dataset.page);
  });
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('active');
});

sidebarOverlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
});

// Handle initial hash or default to overview
function handleHash() {
  const hash = window.location.hash.slice(1);
  if (hash && document.getElementById('page-' + hash)) {
    navigateTo(hash);
  } else {
    navigateTo('overview');
  }
}

window.addEventListener('hashchange', handleHash);
handleHash();

// ===== Syntax Highlighting =====
document.addEventListener('DOMContentLoaded', () => {
  hljs.highlightAll();
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
  // Escape closes mobile sidebar
  if (e.key === 'Escape') {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
  }

  // Ctrl/Cmd + K for quick nav (future search)
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    // Could add search functionality here
  }
});
