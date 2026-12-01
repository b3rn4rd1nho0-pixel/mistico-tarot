* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: #12002b;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  overflow-x: hidden;
  position: relative;
}

/* ===== Blobs coloridos de fundo ===== */
.blob {
  position: fixed;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.55;
  z-index: 0;
  animation: float 14s ease-in-out infinite;
  pointer-events: none;
}
.blob-1 { width: 420px; height: 420px; background: #ff2fd0; top: -80px; left: -80px; }
.blob-2 { width: 380px; height: 380px; background: #00e5ff; bottom: -100px; right: -80px; animation-delay: -3s; }
.blob-3 { width: 300px; height: 300px; background: #ffcc00; top: 40%; left: 50%; animation-delay: -6s; }
.blob-4 { width: 320px; height: 320px; background: #7a3bff; bottom: 20%; left: 10%; animation-delay: -9s; }

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(40px, -30px) scale(1.15); }
}

/* ===== Hero ===== */
.hero {
  position: relative;
  z-index: 1;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
}

.title {
  font-family: 'Cinzel', serif;
  font-weight: 900;
  font-size: clamp(2.6rem, 9vw, 5.5rem);
  background: linear-gradient(90deg, #ff2fd0, #ffcc00, #00e5ff, #7a3bff, #ff2fd0);
  background-size: 300% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shine 5s linear infinite;
  filter: drop-shadow(0 0 20px rgba(255, 47, 208, 0.6));
}
@keyframes shine { to { background-position: 300% center; } }

.subtitle {
  margin-top: 1rem;
  font-weight: 300;
  font-size: clamp(1rem, 2.5vw, 1.3rem);
  color: #fff;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
  max-width: 600px;
}

.btn-primary {
  margin-top: 2rem;
  padding: 1rem 2.4rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #ff2fd0, #ffcc00, #00e5ff);
  background-size: 200% auto;
  color: #12002b;
  text-decoration: none;
  font-weight: 800;
  letter-spacing: 0.5px;
  box-shadow: 0 0 30px rgba(255, 47, 208, 0.7);
  transition: transform 0.2s, box-shadow 0.2s, background-position 0.5s;
  animation: shine 4s linear infinite;
}
.btn-primary:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 0 50px rgba(0, 229, 255, 0.9);
}

/* ===== Seções ===== */
section {
  position: relative;
  z-index: 1;
  padding: 4rem 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
}
section h2 {
  font-family: 'Cinzel', serif;
  font-weight: 900;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  text-align: center;
  margin-bottom: 1.5rem;
  background: linear-gradient(90deg, #ffcc00, #ff2fd0, #00e5ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.about p {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.8;
  color: #f0e6ff;
  font-size: 1.1rem;
}

/* ===== Serviços ===== */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}
.service {
  border-radius: 20px;
  padding: 2rem;
  color: #fff;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  text-align: center;
}
.service:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 20px 50px rgba(255, 47, 208, 0.5);
}
.s1 { background: linear-gradient(135deg, #ff2fd0, #7a3bff); }
.s2 { background: linear-gradient(135deg, #00e5ff, #7a3bff); }
.s3 { background: linear-gradient(135deg, #ffcc00, #ff2fd0); }

.service h3 {
  font-family: 'Cinzel', serif;
  font-weight: 900;
  margin-bottom: 1rem;
  font-size: 1.4rem;
}
.service p {
  font-size: 1.05rem;
  line-height: 1.8;
}

/* ===== Avisos de Pagamento ===== */
.payment-info {
  margin-top: 2.5rem;
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 16px;
  border: 2px dashed #ffcc00;
}
.payment-info p {
  font-size: 1.1rem;
  margin: 0.5rem 0;
  color: #fff;
}

/* ===== Contato ===== */
.contact {
  text-align: center;
}
.hint {
  color: #ffcc00;
  margin-bottom: 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  text-shadow: 0 0 8px rgba(255, 204, 0, 0.6);
}
.contact-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
  margin: 0 auto;
}
.btn-contact {
  padding: 1.2rem;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 800;
  font-size: 1.1rem;
  transition: transform 0.2s, filter 0.2s;
  display: block;
}
.btn-contact:hover {
  transform: scale(1.05);
  filter: brightness(1.2);
}
.btn-whatsapp {
  background: #25D366;
  color: #fff;
  box-shadow: 0 0 20px rgba(37, 211, 102, 0.5);
}
.btn-tiktok {
  background: #000;
  color: #fff;
  border: 2px solid #ff2fd0;
  box-shadow: 0 0 20px rgba(255, 47, 208, 0.3);
}

/* ===== Footer ===== */
footer {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 3rem 1rem;
  color: #fff;
  font-weight: 600;
}
footer .small {
  font-size: 0.85rem;
  margin-top: 0.4rem;
  opacity: 0.8;
  font-weight: 300;
}
