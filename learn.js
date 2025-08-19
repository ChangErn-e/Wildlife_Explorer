// learn.js — tabs, search, flips, modal
document.addEventListener('DOMContentLoaded', () => {
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const categories = Array.from(document.querySelectorAll('.category'));
  const searchInput = document.getElementById('search');
  const cards = Array.from(document.querySelectorAll('.article, .animal')) // fallback
        .concat(Array.from(document.querySelectorAll('.animal')));

  // Tabs behavior
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // active styling
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
      tab.classList.add('active'); tab.setAttribute('aria-selected','true');

      // show related section
      const key = tab.dataset.tab;
      categories.forEach(sec => {
        if (sec.id === key) sec.classList.add('show');
        else sec.classList.remove('show');
      });

      // clear search
      searchInput.value = '';
    });
  });

  // Build a list of all article .animal nodes for search & flip
  const animals = Array.from(document.querySelectorAll('article.animal'));

  // Search (instant)
  const normalize = s => (s||'').toLowerCase().trim();
  searchInput.addEventListener('input', (e) => {
    const q = normalize(e.target.value);
    if (!q) {
      // show only current tab's category
      const activeTab = document.querySelector('.tab.active');
      const activeId = activeTab ? activeTab.dataset.tab : 'mammals';
      categories.forEach(sec => {
        sec.style.display = (sec.id === activeId) ? '' : 'none';
        // reset card visibility
        sec.querySelectorAll('article.animal').forEach(a => a.style.display = '');
      });
      return;
    }

    // If searching, show all categories but only cards that match
    categories.forEach(sec => { sec.style.display = ''; });
    animals.forEach(a => {
      const name = normalize(a.dataset.name);
      const cat = normalize(a.dataset.category);
      const notes = normalize(a.dataset.notes || '');
      const combined = (name + ' ' + cat + ' ' + notes + ' ' + a.innerText).toLowerCase();
      if (combined.includes(q)) a.style.display = '';
      else a.style.display = 'none';
    });
  });

  // Flip behaviour: hover flips on desktop; click toggles on touch
  animals.forEach(a => {
    // allow click to toggle flip (mobile)
    a.addEventListener('click', (ev) => {
      // if clicking the More button, don't flip here
      if (ev.target.closest('.open-modal')) return;
      a.classList.toggle('is-flipped');
    });
    // prevent accidental selection
    a.addEventListener('mouseleave', () => { a.classList.remove('is-flipped'); });
  });

  // Modal: open when clicking "More" buttons
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalNotes = document.getElementById('modal-notes');
  const closeBtn = document.querySelector('.close-modal');

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('.open-modal');
    if (!openBtn) return;
    const card = openBtn.closest('article.animal');
    if (!card) return;
    const img = card.dataset.img || card.querySelector('img')?.src || '';
    const title = card.dataset.name || card.querySelector('h3')?.innerText || '';
    const notes = card.dataset.notes || '';

    modalImg.src = img;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalNotes.textContent = notes;

    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    // focus for accessibility
    closeBtn.focus();
  });

  function closeModal() {
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // initialize: show first tab section only
  const startTab = document.querySelector('.tab.active') || tabs[0];
  if (startTab) startTab.click();
});
