const menuButton = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
const header = document.querySelector('[data-header]');
const serviceSelect = document.querySelector('#service');
const serviceLinks = document.querySelectorAll('[data-service]');
const staticForm = document.querySelector('[data-static-form]');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
  });

  nav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });
}

window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

serviceLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const service = link.getAttribute('data-service');
    if (!serviceSelect || !service) return;
    serviceSelect.value = service;
  });
});

if (staticForm) {
  staticForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const existingAlert = staticForm.parentElement.querySelector('.form-alert');
    existingAlert?.remove();

    const alert = document.createElement('div');
    alert.className = 'form-alert form-alert-success';
    alert.setAttribute('role', 'status');
    alert.textContent = 'Демо-версия на GitHub Pages: заявка визуально проверена. Для рабочей формы используется PHP-версия сайта.';
    staticForm.parentElement.insertBefore(alert, staticForm);
    alert.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
