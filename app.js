(function () {
  // 1. Skill domain tabs (click + keyboard arrow navigation)
  const tabs = Array.from(document.querySelectorAll('.skill-tab'));
  const panels = Array.from(document.querySelectorAll('.skill-panel'));

  function activateTab(tab) {
    const targetId = tab.getAttribute('aria-controls');
    tabs.forEach((t) => {
      const isSelected = t === tab;
      t.setAttribute('aria-selected', String(isSelected));
      t.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected) {
        t.classList.remove(
          'bg-white/80',
          'border',
          'border-light-outline-variant',
          'text-light-on-surface-variant'
        );
        t.classList.add(
          'bg-light-secondary-container',
          'text-light-on-secondary-container',
          'shadow-sm'
        );
      } else {
        t.classList.remove(
          'bg-light-secondary-container',
          'text-light-on-secondary-container',
          'shadow-sm'
        );
        t.classList.add(
          'bg-white/80',
          'border',
          'border-light-outline-variant',
          'text-light-on-surface-variant'
        );
      }
    });

    panels.forEach((panel) => {
      if (panel.id === targetId) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = tabs[(index + 1) % tabs.length];
        next.focus();
        activateTab(next);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = tabs[(index - 1 + tabs.length) % tabs.length];
        prev.focus();
        activateTab(prev);
      }
    });
  });

  // 2. Project category filter chips
  const filterButtons = Array.from(document.querySelectorAll('.project-filter'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        if (active) {
          b.classList.remove(
            'bg-white/80',
            'text-light-on-surface-variant',
            'border',
            'border-light-outline-variant'
          );
          b.classList.add('bg-light-primary', 'text-light-on-primary', 'shadow-sm');
        } else {
          b.classList.remove('bg-light-primary', 'text-light-on-primary', 'shadow-sm');
          b.classList.add(
            'bg-white/80',
            'text-light-on-surface-variant',
            'border',
            'border-light-outline-variant'
          );
        }
      });

      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // 3. Experience timeline accordions
  const expToggles = Array.from(document.querySelectorAll('.exp-toggle'));
  expToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      const bodyId = toggle.getAttribute('aria-controls');
      const body = document.getElementById(bodyId);
      const chevron = toggle.querySelector('.exp-chevron');

      toggle.setAttribute('aria-expanded', String(!expanded));
      if (body) {
        if (expanded) {
          body.setAttribute('hidden', '');
        } else {
          body.removeAttribute('hidden');
        }
      }
      if (chevron) {
        chevron.textContent = expanded ? 'expand_more' : 'expand_less';
      }
    });
  });

  // 4. Copy email action
  const copyButtons = Array.from(document.querySelectorAll('[data-copy-email]'));
  let copyTimer = null;
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = 'nishikantanayak.info@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      const labels = document.querySelectorAll('.copy-email-label');
      labels.forEach((el) => {
        el.textContent = 'Copied Email!';
      });
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        labels.forEach((el) => {
          el.textContent = 'Copy Email';
        });
      }, 2000);
    });
  });
})();
