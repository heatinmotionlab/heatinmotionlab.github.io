const filter = document.querySelector('#member-topic');
const grid = document.querySelector('.member-grid');
const cards = [...grid.children];
const status = document.querySelector('#member-count');
const details = document.querySelector('#member-details');
const controls = document.querySelector('.member-carousel-controls');
const english = document.documentElement.lang === 'en';
let matches = cards;
let selected = 0;
let touchStart;
let ignoreClickUntil = 0;

function showMember(index) {
  if (!matches.length) return;
  selected = (index + matches.length) % matches.length;
  const active = matches[selected];
  const following = matches.length > 1 ? matches[(selected + 1) % matches.length] : null;
  const preceding = matches.length > 2 ? matches[(selected + matches.length - 1) % matches.length] : null;
  for (const card of cards) {
    const position = card === active ? 'active' : card === following ? 'next' : card === preceding ? 'previous' : '';
    card.hidden = !position;
    card.dataset.position = position;
    card.querySelector('button').setAttribute('aria-pressed', String(card === active));
  }
  details.replaceChildren(...[...active.querySelectorAll('h3, p')].map(item => item.cloneNode(true)));
  controls.querySelectorAll('button').forEach(button => { button.disabled = matches.length < 2; });
}

function selectByAddress() {
  const index = cards.findIndex(card => `#${card.id}` === location.hash);
  if (index < 0) return;
  if (!matches.includes(cards[index])) {
    filter.value = '';
    matches = cards;
    status.textContent = '';
  }
  showMember(matches.indexOf(cards[index]));
}

for (const card of cards) {
  const photo = card.querySelector('img');
  const button = document.createElement('button');
  button.type = 'button';
  photo.before(button);
  button.append(photo);
  button.addEventListener('click', event => {
    if (event.detail && performance.now() < ignoreClickUntil) return;
    showMember(matches.indexOf(card));
  });
}

filter.addEventListener('change', () => {
  const active = matches[selected];
  matches = cards.filter(card => !filter.value || card.dataset.topics.split(' ').includes(filter.value));
  showMember(Math.max(0, matches.indexOf(active)));
  status.textContent = english ? `Showing ${matches.length} members` : `显示 ${matches.length} 位成员`;
});
controls.querySelector('[data-previous]').addEventListener('click', () => showMember(selected - 1));
controls.querySelector('[data-next]').addEventListener('click', () => showMember(selected + 1));
grid.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showMember(selected + (event.key === 'ArrowLeft' ? -1 : 1));
  matches[selected].querySelector('button').focus();
});
grid.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') touchStart = { x: event.clientX, y: event.clientY };
});
grid.addEventListener('pointercancel', () => { touchStart = null; });
grid.addEventListener('pointerup', event => {
  if (event.pointerType !== 'touch' || !touchStart) return;
  const x = event.clientX - touchStart.x;
  const y = event.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(x) < 48 || Math.abs(x) < Math.abs(y) * 1.4) return;
  ignoreClickUntil = performance.now() + 350;
  showMember(selected + (x < 0 ? 1 : -1));
});
window.addEventListener('hashchange', selectByAddress);
grid.classList.add('member-carousel');
filter.closest('label').hidden = false;
controls.hidden = false;
showMember(0);
selectByAddress();
