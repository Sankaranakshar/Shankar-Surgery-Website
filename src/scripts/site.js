// Small replacement for the two pieces of webflow.js the site uses:
// the mobile menu (navbar) and the Services page tabs.
// Uses the same class names and attributes as Webflow, so the copied stylesheet styles them unchanged.

// ---------- Mobile menu ----------
// On screens up to 991px wide the menu collapses behind the "hamburger" button.
// Webflow opens it by putting a copy of the menu in an overlay just below the bar; we do the same.
for (const nav of document.querySelectorAll('.w-nav')) {
  const button = nav.querySelector('.w-nav-button');
  const menu = nav.querySelector('.w-nav-menu');
  if (!button || !menu) continue;

  const duration = Number(nav.dataset.duration || 400);
  const overlay = document.createElement('div');
  overlay.className = 'w-nav-overlay';
  overlay.id = 'mobile-menu';
  nav.appendChild(overlay);

  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', '0');
  button.setAttribute('aria-label', 'Menu');
  button.setAttribute('aria-controls', overlay.id);
  button.setAttribute('aria-expanded', 'false');

  let open = false;

  function openMenu() {
    const copy = menu.cloneNode(true);
    copy.setAttribute('data-nav-menu-open', '');
    copy.querySelectorAll('.w-nav-link').forEach((a) => a.classList.add('w--nav-link-open'));
    overlay.replaceChildren(copy);
    overlay.style.display = 'block';
    const height = copy.offsetHeight;
    overlay.style.height = height + 'px';
    copy.style.transition = 'none';
    copy.style.transform = `translateY(-${height}px)`;
    copy.getBoundingClientRect();
    copy.style.transition = `transform ${duration}ms ease`;
    copy.style.transform = 'translateY(0)';
    button.classList.add('w--open');
    button.setAttribute('aria-expanded', 'true');
    open = true;
  }

  function closeMenu() {
    if (!open) return;
    const copy = overlay.firstElementChild;
    button.classList.remove('w--open');
    button.setAttribute('aria-expanded', 'false');
    open = false;
    if (!copy) return;
    copy.style.transform = `translateY(-${copy.offsetHeight}px)`;
    setTimeout(() => {
      if (open) return;
      overlay.style.display = 'none';
      overlay.style.height = '';
      overlay.replaceChildren();
    }, duration);
  }

  const toggle = () => (open ? closeMenu() : openMenu());
  button.addEventListener('click', toggle);
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', (e) => { if (open && !nav.contains(e.target)) closeMenu(); });
  overlay.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  window.matchMedia('(min-width: 992px)').addEventListener('change', (e) => { if (e.matches) closeMenu(); });
}

// ---------- Tabs (Services page) ----------
// Starts after any page custom code has run (the Services page has a small Webflow script that
// changes which tab opens first), then shows the tab marked current.
function initTabs() {
for (const tabs of document.querySelectorAll('.w-tabs')) {
  const links = [...tabs.querySelectorAll('.w-tab-link[data-w-tab]')];
  const panes = [...tabs.querySelectorAll('.w-tab-pane[data-w-tab]')];
  const fadeIn = Number(tabs.dataset.durationIn || 300);

  tabs.querySelector('.w-tab-menu')?.setAttribute('role', 'tablist');
  links.forEach((link, i) => {
    const id = `tab-${i + 1}`;
    link.id = id;
    link.setAttribute('role', 'tab');
    link.setAttribute('href', '#');
    const pane = panes.find((p) => p.dataset.wTab === link.dataset.wTab);
    if (pane) {
      pane.id = `${id}-panel`;
      pane.setAttribute('role', 'tabpanel');
      pane.setAttribute('aria-labelledby', id);
      link.setAttribute('aria-controls', pane.id);
    }
  });

  function select(name, focus = false) {
    for (const link of links) {
      const on = link.dataset.wTab === name;
      link.classList.toggle('w--current', on);
      link.setAttribute('aria-selected', String(on));
      link.setAttribute('tabindex', on ? '0' : '-1');
      if (on && focus) link.focus();
    }
    for (const pane of panes) {
      const on = pane.dataset.wTab === name;
      if (on && !pane.classList.contains('w--tab-active')) {
        pane.style.opacity = '0';
        pane.classList.add('w--tab-active');
        pane.getBoundingClientRect();
        pane.style.transition = `opacity ${fadeIn}ms ease`;
        pane.style.opacity = '1';
      } else if (!on) {
        pane.classList.remove('w--tab-active');
      }
    }
  }

  const start = links.find((l) => l.classList.contains('w--current'))?.dataset.wTab;
  select(start || tabs.dataset.current || links[0]?.dataset.wTab);

  links.forEach((link, i) => {
    link.addEventListener('click', (e) => { e.preventDefault(); select(link.dataset.wTab); });
    link.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      select(links[(i + step + links.length) % links.length].dataset.wTab, true);
    });
  });
}
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTabs);
else initTabs();
