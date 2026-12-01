// ===== Virar cartas =====
const cards = document.querySelectorAll('.card');
const result = document.getElementById('result');

function revealCard(card) {
  card.classList.toggle('flipped');
  if (card.classList.contains('flipped')) {
    result.innerHTML = `<strong>${card.dataset.name}</strong> — ${card.dataset.meaning}`;
  } else {
    result.innerHTML = '';
  }
}

cards.forEach(card => {
  card.addEventListener('click', () => revealCard(card));

  let startX = null;
  card.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  card.addEventListener('touchend', e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) revealCard(card);
    startX = null;
  });
});
