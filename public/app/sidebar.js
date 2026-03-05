/* ================================================================
   THUNDERSCAN APP — Shared Sidebar Module Toggle
   Handles ThunderScan ↔ Thor module switching (topbar) +
   bottom-left user popup + active nav state
   ================================================================ */

(function () {

  /* ── Determine which module is active from localStorage or page hint ── */
  function getStoredModule() {
    return localStorage.getItem('ts_module') || 'thunderscan';
  }

  function setStoredModule(mod) {
    localStorage.setItem('ts_module', mod);
  }

  /* ── Apply the active module to the sidebar + topbar toggle ── */
  function applyModule(mod) {
    const sidebar  = document.querySelector('.a3-sidebar');
    const tsNav    = document.getElementById('mod-nav-ts');
    const thorNav  = document.getElementById('mod-nav-thor');
    const btnTS    = document.getElementById('mod-btn-ts');
    const btnThor  = document.getElementById('mod-btn-thor');
    if (!tsNav || !thorNav) return;

    if (mod === 'thor') {
      tsNav.classList.remove('visible');
      thorNav.classList.add('visible');
      if (sidebar) sidebar.classList.add('thor-mode');
      if (btnTS)   btnTS.classList.remove('active-ts');
      if (btnThor) btnThor.classList.add('active-thor');
    } else {
      thorNav.classList.remove('visible');
      tsNav.classList.add('visible');
      if (sidebar) sidebar.classList.remove('thor-mode');
      if (btnThor) btnThor.classList.remove('active-thor');
      if (btnTS)   btnTS.classList.add('active-ts');
    }
    setStoredModule(mod);
  }

  /* ── Public toggle function called by topbar buttons ── */
  window.switchModule = function (mod) {
    applyModule(mod);
    // Navigate to the right home page when switching modules
    const currentPath = window.location.pathname;
    const thorPages = ['thor-askdb','thor-reports','thor-queries',
                       'thor-alerts','thor-trends','thor-export',
                       'thor-settings','thor-connections'];
    const isThorPage = thorPages.some(p => currentPath.includes(p));

    if (mod === 'thor' && !isThorPage) {
      window.location.href = 'thor-askdb';
    } else if (mod === 'thunderscan' && isThorPage) {
      window.location.href = 'dashboard';
    }
  };

  /* ── Auto-detect module from current page URL ── */
  function detectModuleFromPage() {
    const path = window.location.pathname;
    const thorPages = ['thor-askdb','thor-reports','thor-queries',
                       'thor-alerts','thor-trends','thor-export',
                       'thor-settings','thor-connections'];
    return thorPages.some(p => path.includes(p)) ? 'thor' : null;
  }

  /* ── Mark the current page link as active ── */
  function markActiveLink() {
    const path  = window.location.pathname;
    const parts = path.split('/');
    const file  = parts[parts.length - 1].replace('.html', '');

    document.querySelectorAll('.a3-nav-link').forEach(link => {
      link.classList.remove('active');
      const href = (link.getAttribute('href') || '').replace('.html', '');
      if (href && file && file === href) {
        link.classList.add('active');
      }
    });
  }

  /* ── Bottom-left user pill popup (opens upward) ── */
  window.toggleUserPill = function (e) {
    e.stopPropagation();
    const pill   = document.getElementById('userPill');
    const popup  = document.getElementById('userPopup');
    if (!popup) return;
    const isOpen = popup.classList.toggle('open');
    if (pill) pill.classList.toggle('open', isOpen);
  };

  /* ── Mobile sidebar helpers ── */
  window.toggleSidebar = function () {
    const sb = document.querySelector('.a3-sidebar');
    const ov = document.getElementById('a3Overlay');
    if (!sb) return;
    const open = sb.classList.toggle('open');
    if (ov) ov.classList.toggle('visible', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  window.closeSidebar = function () {
    const sb = document.querySelector('.a3-sidebar');
    const ov = document.getElementById('a3Overlay');
    if (sb) sb.classList.remove('open');
    if (ov) ov.classList.remove('visible');
    document.body.style.overflow = '';
  };

  /* ── Close popups on outside click ── */
  document.addEventListener('click', function (e) {
    const popup = document.getElementById('userPopup');
    const pill  = document.getElementById('userPill');
    if (popup && popup.classList.contains('open')) {
      if (!pill || !pill.contains(e.target)) {
        popup.classList.remove('open');
        if (pill) pill.classList.remove('open');
      }
    }
  });

  /* ── Init on DOMContentLoaded ── */
  document.addEventListener('DOMContentLoaded', function () {
    const pageModule = detectModuleFromPage();
    const mod = pageModule || getStoredModule();
    applyModule(mod);
    markActiveLink();

    // Close sidebar on nav-link click (mobile)
    document.querySelectorAll('.a3-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) closeSidebar();
      });
    });
  });

})();
