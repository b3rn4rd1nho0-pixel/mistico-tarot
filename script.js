// ===== Criar Estrelas =====
const starsContainer = document.getElementById('stars');
const starCount = 70;

for (let i = 0; i < starCount; i++) {
  const star = document.createElement('div');
  star.classList.add('star');
  const size = Math.random() * 2 + 1;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  starsContainer.appendChild(star);
}

// ===== Criar Cartas Voando =====
const cardsContainer = document.getElementById('flying-cards-container');
const symbols = ['✦', '☾', '🜁', '🜃', '🜂', '🜄', '☆', '✧'];
const cardCount = 12;

for (let i = 0; i < cardCount; i++) {
  const card = document.createElement('div');
  card.classList.add('flying-card');
  
  // Símbolo aleatório
  card.innerText = symbols[Math.floor(Math.random() * symbols.length)];
  
  // Posição inicial X aleatória
  card.style.left = `${Math.random() * 100}%`;
  
  // Duração da animação (entre 15s e 30s)
  const duration = Math.random() * 15 + 15;
  card.style.animationDuration = `${duration}s`;
  
  // Atraso para não começarem todas juntas
  card.style.animationDelay = `${Math.random() * 20}s`;
  
  // Tamanho levemente variado
  const scale = Math.random() * 0.5 + 0.7;
  card.style.transform = `scale(${scale})`;

  cardsContainer.appendChild(card);
}
