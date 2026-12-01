* { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --gold: #d4af37;
  --gold-light: #f3e5ab;
  --dark-bg: #0a0510;
  --purple-dark: #1a0b2e;
  --text-main: #e0d5eb;
}

body {
  background: radial-gradient(circle at top, var(--purple-dark) 0%, var(--dark-bg) 80%);
  color: var(--text-main);
  font-family: 'Cormorant Garamond', serif;
  overflow-x: hidden;
  position: relative;
  min-height: 100vh;
}

/* ===== Fumacinha e Estrelas ===== */
.mist {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: url('https://www.transparenttextures.com/patterns/stardust.png');
  opacity: 0.15;
  z-index: 0;
  pointer-events: none;
  animation: mistMove 60s linear infinite;
}
@keyframes mistMove {
  from { background-position: 0 0; }
  to { background-position: 500px 500px; }
}

.stars { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; }
.star {
  position: absolute;
  background: var(--gold-light);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--gold);
  animation: twinkle 4s infinite alternate;
}
@keyframes twinkle { to { opacity: 0.1; transform: scale(0.8); } }

/* ===== Cartas Voando ===== */
#flying-cards-container {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}
.flying-card {
  position: absolute;
  width: 50px; height: 80px;
  background: linear-gradient(135deg, #1a0b2e, #0a0510);
  border: 1px solid var(--gold);
  border-radius: 6px;
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.2);
  display: flex; justify-content: center; align-items: center;
  color: var(--gold);
  font-size: 1.2rem;
  opacity: 0;
  animation: fly linear infinite;
}
@keyframes fly {
  0% { transform: translateY(110vh) rotate(0deg) scale(0.8); opacity: 0; }
  10% { opacity: 0.6; }
  90% { opacity: 0.6; }
  100% { transform: translateY(-20vh) rotate(360deg) scale(1.2); opacity: 0; }
}

/* ===== Estrutura Geral ===== */
section {
  position: relative;
  z-index: 2;
  padding: 3rem 1.5rem;
  max-width: 1000px;
  margin: 0 auto;
}

.glass-panel {
  background: rgba(20, 10, 30, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  padding: 2.5rem;
}

.hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  min-height: 90vh;
  padding: 2rem;
}

.title {
  font-family: 'Cinzel', serif;
  font-weight: 900;
  font-size: clamp(2.8rem, 10vw, 6rem);
  color: var(--gold);
  text-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
  line-height: 1.1;
  margin-bottom: 1rem;
}

.subtitle {
  font-size: clamp(1.2rem, 3vw, 1.5rem);
  color: var(--text-main);
  font-style: italic;
  margin-bottom: 2rem;
  letter-spacing: 1px;
}

.btn-primary {
  padding: 1rem 2.5rem;
  border: 1px solid var(--gold);
  background: transparent;
  color: var(--gold);
  text-decoration: none;
  font-family: 'Cinzel', serif;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 2px;
  border-radius: 4px;
  transition: all 0.4s ease;
  box-shadow: inset 0 0 0 0 var(--gold);
}

.btn-primary:hover {
  background: var(--gold);
  color: var(--dark-bg);
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.6);
}

h2 {
  font-family: 'Cinzel', serif;
  font-size: clamp(1.6rem, 4vw, 2.2rem);
  text-align: center;
  color: var(--gold);
  margin-bottom: 1.5rem;
  letter-spacing: 1px;
}

.about p {
  text-align: center;
  font-size: 1.3rem;
  line-height: 1.8;
}

/* ===== Serviços ===== */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.service {
  text-align: center;
  transition: transform 0.3s ease, border-color 0.3s;
}

.service:hover {
  transform: translateY(-5px);
  border-color: var(--gold);
  background: rgba(30, 15, 45, 0.8);
}

.service h3 {
  font-family: 'Cinzel', serif;
  color: var(--gold);
  font-size: 1.4rem;
  margin-bottom: 1rem;
}

.service p {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

/* ===== Pagamento e Horários ===== */
.payment-info {
  text-align: center;
  border-color: rgba(212, 175, 55, 0.6);
  background: rgba(212, 175, 55, 0.05);
}

.payment-info p {
  font-size: 1.2rem;
  margin: 0.8rem 0;
  line-height: 1.5;
}

/* ===== Contato ===== */
.contact {
  text-align: center;
  margin-bottom: 3rem;
}

.hint {
  font-size: 1.2rem;
  font-style: italic;
  margin-bottom: 2rem;
  color: var(--gold-light);
}

.contact-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 350px;
  margin: 0 auto;
}

.btn-contact {
  padding: 1rem;
  border-radius: 4px;
  text-decoration: none;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 1px;
  transition: all 0.3s;
  display: block;
}

.btn-whatsapp {
  background: transparent;
  color: #25D366;
  border: 1px solid #25D366;
}

.btn-whatsapp:hover {
  background: #25D366;
  color: #000;
  box-shadow: 0 0 15px rgba(37, 211, 102, 0.4);
}

.btn-tiktok {
  background: transparent;
  color: #fff;
  border: 1px solid #fff;
}

.btn-tiktok:hover {
  background: #fff;
  color: #000;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.4);
}

/* ===== Footer ===== */
footer {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 2rem 1rem;
  border-top: 1px solid rgba(212, 175, 55, 0.2);
  font-family: 'Cinzel', serif;
  color: var(--gold);
}

footer .small {
  font-family: 'Cormorant Garamond', serif;
  font-size: 1rem;
  margin-top: 0.5rem;
  opacity: 0.6;
  color: var(--text-main);
    }
