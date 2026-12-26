const gallery = document.querySelector('dialog');
const full = document.querySelector('#full');
const image = full.querySelector('img');
const caption = document.querySelector('#caption');
const slides = [
  ['overview', 'Обзор системы'],
  ['hardware', 'Оборудование'],
  ['disk', 'Анализ дисков']
];
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  const [name, title] = slides[current];
  full.href = image.src = './' + name + '.png';
  image.alt = title;
  caption.textContent = title + ' · ' + (current + 1) + ' / ' + slides.length;
}

document.querySelector('#show').addEventListener('click', event => {
  if (!gallery.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  showSlide(0);
  gallery.showModal();
});
document.querySelector('#close').onclick = () => gallery.close();
document.querySelector('#prev').onclick = () => showSlide(current - 1);
document.querySelector('#next').onclick = () => showSlide(current + 1);
gallery.addEventListener('click', event => {
  if (event.target === gallery) gallery.close();
});
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showSlide(current - 1);
  if (event.key === 'ArrowRight') showSlide(current + 1);
});
