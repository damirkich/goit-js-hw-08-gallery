// Отримуємо посилання на DOM-елементи
const galleryContainer = document.querySelector('.js-gallery');
const lightbox = document.querySelector('.js-lightbox');
const lightboxImage = document.querySelector('.lightbox__image');
const closeButton = document.querySelector('[data-action="close-lightbox"]');

// Створення розмітки галереї
function createGalleryMarkup(items) {
  return items
    .map(item => {
      return `
        <li class="gallery__item">
          <a
            class="gallery__link"
            href="${item.original}"
          >
            <img
              class="gallery__image"
              src="${item.preview}"
              data-source="${item.original}"
              alt="${item.description}"
            />
          </a>
        </li>
      `;
    })
    .join('');
}

// Рендер галереї
function renderGallery() {
  const markup = createGalleryMarkup(galleryItems);
  galleryContainer.insertAdjacentHTML('beforeend', markup);
}

// Відкриття модального вікна
function openModal() {
  lightbox.classList.add('is-open');
}

// Закриття модального вікна
function closeModal() {
  lightbox.classList.remove('is-open');
  lightboxImage.src = '';
  lightboxImage.alt = '';
}

// Обробник кліку по галереї
function onGalleryClick(event) {
  event.preventDefault();

  // Перевіряємо, чи клікнули саме на зображення
  const isImage = event.target.classList.contains('gallery__image');
  if (!isImage) return;

  // Отримуємо URL великого зображення та опис
  const largeImageUrl = event.target.dataset.source;
  const altText = event.target.alt;

  // Підміняємо значення src та alt у модальному вікні
  lightboxImage.src = largeImageUrl;
  lightboxImage.alt = altText;

  // Відкриваємо модальне вікно
  openModal();
}

// Обробник кліку по кнопці закриття
function onCloseButtonClick() {
  closeModal();
}

// Обробник кліку по оверлею (для додаткового функціоналу)
function onOverlayClick(event) {
  if (event.target.classList.contains('lightbox__overlay')) {
    closeModal();
  }
}

// Ініціалізація галереї та підписка на події
function init() {
  renderGallery();
  galleryContainer.addEventListener('click', onGalleryClick);
  closeButton.addEventListener('click', onCloseButtonClick);
  lightbox.addEventListener('click', onOverlayClick);
}

// Запускаємо ініціалізацію
init();