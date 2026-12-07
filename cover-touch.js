const grid = document.querySelector(".photo-grid");
let flipped = null;
let touchCard = null;

function reveal(card) {
  flipped?.classList.remove("is-flipped");
  flipped = card;
  flipped?.classList.add("is-flipped");
}

grid.addEventListener("pointerdown", event => {
  touchCard = event.pointerType === "touch" ? event.target.closest(".cover-pane") : null;
});

grid.addEventListener("click", event => {
  const card = event.target.closest(".cover-pane");
  if (!card || card !== touchCard || event.detail === 0) return;
  touchCard = null;
  if (card === flipped) {
    reveal(null);
    return;
  }
  event.preventDefault();
  reveal(card);
});

document.addEventListener("pointerdown", event => {
  if (!grid.contains(event.target)) {
    touchCard = null;
    reveal(null);
  }
});

const featureFigure = document.querySelector('.feature-figure');
featureFigure?.addEventListener('click', () => {
  const flipped = featureFigure.getAttribute('aria-pressed') === 'true';
  featureFigure.setAttribute('aria-pressed', String(!flipped));
});
