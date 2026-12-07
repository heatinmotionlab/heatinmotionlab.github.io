const memberTrack = document.querySelector('.home-people-track');
const memberActions = document.querySelector('.home-people-actions');
const [previousMember, nextMember] = memberActions.querySelectorAll('button');

function updateMemberControls() {
  previousMember.disabled = memberTrack.scrollLeft <= 1;
  nextMember.disabled = memberTrack.scrollLeft + memberTrack.clientWidth >= memberTrack.scrollWidth - 1;
}

function scrollMembers(direction) {
  const card = memberTrack.firstElementChild;
  const gap = parseFloat(getComputedStyle(memberTrack).columnGap);
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
  memberTrack.scrollBy({ left: direction * (card.offsetWidth + gap), behavior });
}

previousMember.addEventListener('click', () => scrollMembers(-1));
nextMember.addEventListener('click', () => scrollMembers(1));
memberTrack.addEventListener('scroll', updateMemberControls, { passive: true });
window.addEventListener('resize', updateMemberControls);
memberActions.hidden = false;
updateMemberControls();
