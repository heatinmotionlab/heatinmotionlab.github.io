const researchBook = document.querySelector('.research-book');
const topics = [...researchBook.querySelectorAll('.research-spread')];
const controls = researchBook.querySelector('.research-book-controls');
const previous = controls.querySelector('[data-previous]');
const next = controls.querySelector('[data-next]');
const page = controls.querySelector('output');
let activeIndex = 0;

function makePreview(className, step) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `research-preview ${className}`;
  button.addEventListener('click', () => showTopic(activeIndex + step, true));
  return button;
}

const previewAbove = makePreview('research-preview--above', -1);
const previewBelow = makePreview('research-preview--below', 1);
researchBook.prepend(previewAbove);
controls.before(previewBelow);

function updatePreview(button, topic, direction) {
  button.hidden = !topic;
  if (!topic) return;
  const arrow = document.createElement('span');
  arrow.className = `chevron chevron--${direction}`;
  arrow.setAttribute('aria-hidden', 'true');
  button.replaceChildren(arrow, topic.querySelector('h2').textContent, arrow.cloneNode());
}

function showTopic(index, updateAddress = false) {
  if (index < 0 || index >= topics.length) return;
  const direction = index < activeIndex ? 'previous' : 'next';
  activeIndex = index;
  researchBook.dataset.direction = direction;
  topics.forEach((topic, position) => { topic.hidden = position !== index; });
  previous.disabled = index === 0;
  next.disabled = index === topics.length - 1;
  page.textContent = `${index + 1} / ${topics.length}`;
  updatePreview(previewAbove, topics[index - 1], 'up');
  updatePreview(previewBelow, topics[index + 1], 'down');
  if (updateAddress) history.replaceState(null, '', `#${topics[index].id}`);
}

function showAddressTopic() {
  const index = topics.findIndex(topic => `#${topic.id}` === location.hash);
  showTopic(index < 0 ? 0 : index);
}

previous.addEventListener('click', () => showTopic(activeIndex - 1, true));
next.addEventListener('click', () => showTopic(activeIndex + 1, true));
researchBook.addEventListener('keydown', event => {
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
  event.preventDefault();
  showTopic(activeIndex + (event.key === 'ArrowUp' ? -1 : 1), true);
});
window.addEventListener('hashchange', showAddressTopic);
showAddressTopic();
researchBook.classList.add('is-ready');
controls.hidden = false;
