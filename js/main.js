document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Fechar' : 'Menu';
    });
  }

  const tabs = document.querySelectorAll('.concept-tab');
  const groups = document.querySelectorAll('.concept-group');
  if (tabs.length && groups.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter');
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        groups.forEach((group) => {
          const cat = group.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            group.classList.remove('is-hidden');
          } else {
            group.classList.add('is-hidden');
          }
        });
      });
    });
  }

  const forms = document.querySelectorAll('form[data-editorial-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fb = form.querySelector('.form-feedback');
      if (fb) {
        fb.classList.add('is-visible');
        form.reset();
      }
    });
  });
});
