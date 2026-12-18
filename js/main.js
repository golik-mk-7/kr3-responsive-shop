// ==========================================================================
// МОБИЛЬНОЕ МЕНЮ (бургер)
// ==========================================================================
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.site-nav__list');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
  });

  // Закрытие меню при клике на ссылку (мобильный UX)
  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================================================
// МОДАЛЬНОЕ ОКНО БЫСТРОГО ЗАКАЗА
// ==========================================================================
const orderDialog = document.getElementById('order-dialog');
const quickOrderButtons = document.querySelectorAll('[data-open-dialog]');
const closeDialogButton = document.getElementById('close-order-dialog');
const cancelOrderButton = document.getElementById('cancel-order');
const quickProductInput = document.getElementById('quick-product');

// Открытие модалки с передачей названия товара
quickOrderButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (quickProductInput && button.dataset.product) {
      quickProductInput.value = button.dataset.product;
    }
    if (orderDialog) {
      orderDialog.showModal();
    }
  });
});

// Закрытие модалки
if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => orderDialog.close());
}

if (cancelOrderButton && orderDialog) {
  cancelOrderButton.addEventListener('click', () => orderDialog.close());
}

// Закрытие по клику на backdrop
if (orderDialog) {
  orderDialog.addEventListener('click', (e) => {
    if (e.target === orderDialog) {
      orderDialog.close();
    }
  });
}

// ==========================================================================
// ВАЛИДАЦИЯ ФОРМЫ ЗАЯВКИ
// ==========================================================================
function setupFormValidation(formId, successId) {
  const form = document.getElementById(formId);
  const successMessage = document.getElementById(successId);

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Сброс предыдущих ошибок
    Array.from(form.elements).forEach(element => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    // Проверка валидности
    if (!form.checkValidity()) {
      Array.from(form.elements).forEach(element => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });
      form.reportValidity();
      return;
    }

    // Успешная отправка (учебная — без backend)
    if (successMessage) {
      successMessage.hidden = false;
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    form.reset();

    // Закрытие модалки, если форма внутри неё
    if (form.closest('dialog')) {
      form.closest('dialog').close();
    }
  });
}

// Подключаем валидацию ко всем формам
setupFormValidation('order-form', 'success-message');
setupFormValidation('quick-order-form', 'success-message');
setupFormValidation('contact-form', 'contact-success-message');

// ==========================================================================
// ФИЛЬТР КАТАЛОГА (учебный — без backend)
// ==========================================================================
const filtersForm = document.getElementById('filters-form');
if (filtersForm) {
  filtersForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // В реальном проекте здесь фильтрация карточек
    alert('Фильтры применены (учебная демонстрация)');
  });
}

// ==========================================================================
// ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ
// ==========================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId.length < 2) return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});