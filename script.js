const container = document.getElementById('flying-cards');
const symbols = ['✦', '☾', '☀', '✧', '🜁', '🜃', '♆', '♇'];
const cardCount = 15; // Quantidade de cartas na tela

for (let i = 0; i < cardCount; i++) {
  const card = document.createElement('div');
  card.classList.add('card');
  
  // Símbolo aleatório
  card.innerText = symbols[Math.floor(Math.random() * symbols.length)];
  
  // Posição horizontal aleatória
  card.style.left = `${Math.random() * 100}vw`;
  
  // Tamanho aleatório (entre 50px e 100px de largura)
  const size = Math.random() * 50 + 50;
  card.style.width = `${size}px`;
  card.style.height = `${size * 1.7}px`;
  
  // Duração da animação (entre 15 e 35 segundos)
  const duration = Math.random() * 20 + 15;
  card.style.animationDuration = `${duration}s`;
  
  // Atraso inicial para não começarem todas juntas
  card.style.animationDelay = `-${Math.random() * 20}s`;
  
  container.appendChild(card);
}
