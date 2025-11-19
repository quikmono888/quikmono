// Minimal enhancements
document.addEventListener('DOMContentLoaded', () => {
  // Highlight section in URL on click (for accessibility feedback)
  document.querySelectorAll('a.card, .back-top').forEach(a => {
    a.addEventListener('click', () => {
      // no-op; smooth scroll handled by CSS, but keeping hook for future
    });
  });
  
  const bg = document.querySelector('.bg-orbs');
  if (bg) for (let i = 0; i < 23; i++) {
    const s = document.createElement('span');
    s.className = 'orb';
    s.style.left = Math.random()*100 + '%';
    s.style.top = Math.random()*100 + '%';
    s.style.animationDuration = (6 + Math.random()*6) + 's';
    s.style.animationDelay = (-Math.random()*6) + 's';
    bg.appendChild(s);
  }

  // Loading overlay on category click
  const overlay = document.getElementById('loading-overlay');
  const steamCard = document.getElementById('steam-card');
  const adminModal = document.getElementById('admin-modal');
  const adminForm = document.getElementById('admin-form');
  const adminCodeInput = document.getElementById('admin-code');
  const adminCancel = document.getElementById('admin-cancel');
  const adminError = document.getElementById('admin-error');
  const archiveCard = document.getElementById('archive-card');
  let adminNavigateTo = null;

  // Default behavior for non-Steam cards
  document.querySelectorAll('a.card:not(#steam-card)').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const target = card.getAttribute('href');
      if (!target || !overlay) return;
      overlay.classList.add('show');
      setTimeout(() => {
        overlay.classList.remove('show');
        if (target.startsWith('#')) {
          location.hash = target;
        } else {
          window.location.href = target;
        }
      }, 2600);
    });
  });

  // Steam card requires admin code
  if (steamCard) {
    steamCard.addEventListener('click', (e) => {
      e.preventDefault();
      if (adminModal) {
        // navigate to external link after admin confirmation
        adminNavigateTo = 'https://swav-2-steam-free--fnafmoovie.on.websim.com';
        adminModal.classList.add('show');
        adminModal.setAttribute('aria-hidden', 'false');
        adminCodeInput?.focus();
        adminError && (adminError.textContent = '');
      }
    });
  }

  // Archive card requires admin code and navigates to external URL
  if (archiveCard) {
    archiveCard.addEventListener('click', (e) => {
      e.preventDefault();
      if (adminModal) {
        adminNavigateTo = 'https://archive.org';
        adminModal.classList.add('show');
        adminModal.setAttribute('aria-hidden', 'false');
        adminCodeInput?.focus();
        adminError && (adminError.textContent = '');
      }
    });
  }

  // New: Javascript Tools (animejs.com) admin-only link
  const jsToolsCard = document.getElementById('js-tools-card');
  if (jsToolsCard) {
    jsToolsCard.addEventListener('click', (e) => {
      e.preventDefault();
      if (adminModal) {
        adminNavigateTo = 'https://animejs.com';
        adminModal.classList.add('show');
        adminModal.setAttribute('aria-hidden', 'false');
        adminCodeInput?.focus();
        adminError && (adminError.textContent = '');
      }
    });
  }

  // Admin modal interactions
  adminCancel?.addEventListener('click', () => {
    adminModal?.classList.remove('show');
    adminModal?.setAttribute('aria-hidden', 'true');
  });

  adminForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = (adminCodeInput?.value || '').trim();
    if (!code) {
      if (adminError) adminError.textContent = 'Veuillez entrer un code valide.';
      return;
    }
    // Require exact admin code
    if (code !== '10869') {
      if (adminError) adminError.textContent = 'Code administrateur incorrect.';
      return;
    }
    // Close modal then show loader and navigate
    adminModal?.classList.remove('show');
    adminModal?.setAttribute('aria-hidden', 'true');

    const target = adminNavigateTo || 'steam.html';
    overlay?.classList.add('show');
    setTimeout(() => {
      overlay?.classList.remove('show');
      window.location.href = target;
    }, 2600);
  });
});