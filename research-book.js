const researchBook = document.querySelector('.research-book');
const topics = [...researchBook.querySelectorAll('.research-spread')];
const controls = researchBook.querySelector('.research-book-controls');
const previous = controls.querySelector('[data-previous]');
const next = controls.querySelector('[data-next]');
const page = controls.querySelector('output');
let activeIndex = 0;
let touchStart;

function showTopic(index, updateAddress = false) {
  if (index < 0 || index >= topics.length) return;
  const direction = index < activeIndex ? 'previous' : 'next';
  activeIndex = index;
  researchBook.dataset.direction = direction;
  topics.forEach((topic, position) => { topic.hidden = position !== index; });
  previous.disabled = index === 0;
  next.disabled = index === topics.length - 1;
  page.textContent = `${index + 1} / ${topics.length}`;
  if (updateAddress) history.replaceState(null, '', `#${topics[index].id}`);
}

function showAddressTopic() {
  const index = topics.findIndex(topic => `#${topic.id}` === location.hash);
  showTopic(index < 0 ? 0 : index);
}

previous.addEventListener('click', () => showTopic(activeIndex - 1, true));
next.addEventListener('click', () => showTopic(activeIndex + 1, true));
researchBook.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showTopic(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1), true);
});
researchBook.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch' || event.target.closest('a, button')) return;
  touchStart = { x: event.clientX, y: event.clientY };
});
researchBook.addEventListener('pointercancel', () => { touchStart = null; });
researchBook.addEventListener('pointerup', event => {
  if (!touchStart || event.pointerType !== 'touch') return;
  const x = event.clientX - touchStart.x;
  const y = event.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.4) showTopic(activeIndex + (x < 0 ? 1 : -1), true);
});
window.addEventListener('hashchange', showAddressTopic);
showAddressTopic();
researchBook.classList.add('is-ready');
controls.hidden = false;
