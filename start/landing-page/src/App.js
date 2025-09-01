// src/App.js
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const animalsRef = useRef(null);
  const helpRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    // Animações iniciais
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' }
    );

    // Animações de scroll
    gsap.fromTo(
      aboutRef.current,
      { opacity: 0, x: -100 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo(
      animalsRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: animalsRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    gsap.fromTo(
      helpRef.current,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        scrollTrigger: {
          trigger: helpRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Animação do footer
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%'
        }
      }
    );

    // Animação dos cards de animais
    const animalCards = document.querySelectorAll('.animal-card');
    animalCards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // Animação flutuante do ícone de coração
    gsap.to('.floating-heart', {
      y: -15,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut'
    });
  }, []);

  return (
    <div className="app">
      {/* Hero Section */}
      <section ref={heroRef} className="hero">
        <div className="hero-content">
          <h1>Amor Peludo</h1>
          <p>Cuidando de animais abandonados com amor e dedicação</p>
          <div className="hero-buttons">
            <button className="btn primary">Adote um Amigo</button>
            <button className="btn secondary">Faça uma Doação</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-heart">❤️</div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="about">
        <div className="container">
          <h2>Sobre Nossa ONG</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                Há mais de 10 anos, o Amor Peludo resgata, cuida e encontra lares amorosos 
                para animais abandonados. Nossa missão é transformar vidas através do amor 
                e cuidado responsável.
              </p>
              <p>
                Atendemos mais de 200 animais por mês, oferecendo tratamento veterinário, 
                alimentação adequada e muito carinho enquanto esperam por uma família.
              </p>
              <div className="stats">
                <div className="stat">
                  <span className="number">1,200+</span>
                  <span>Animais Resgatados</span>
                </div>
                <div className="stat">
                  <span className="number">950+</span>
                  <span>Adoções Realizadas</span>
                </div>
                <div className="stat">
                  <span className="number">50+</span>
                  <span>Voluntários Ativos</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img src="@public/images/TutorsComAnimais.jpg" alt="Cuidadores com animais" />
            </div>
          </div>
        </div>
      </section>

      {/* Animals Section */}
      <section ref={animalsRef} className="animals">
        <div className="container">
          <h2>Conheça Nossos Amigos</h2>
          <div className="animals-grid">
            <div className="animal-card">
              <img src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=300&q=80" alt="Cachorro" />
              <h3>Rex</h3>
              <p>2 anos • Macho • Grande Porte</p>
              <button className="btn small">Adotar</button>
            </div>
            <div className="animal-card">
              <img src="https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=300&q=80" alt="Gato" />
              <h3>Luna</h3>
              <p>1 ano • Fêmea • Pequeno Porte</p>
              <button className="btn small">Adotar</button>
            </div>
            <div className="animal-card">
              <img src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=300&q=80" alt="Cachorro" />
              <h3>Thor</h3>
              <p>3 anos • Macho • Médio Porte</p>
              <button className="btn small">Adotar</button>
            </div>
            <div className="animal-card">
              <img src="https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=300&q=80" alt="Gato" />
              <h3>Mimi</h3>
              <p>6 meses • Fêmea • Pequeno Porte</p>
              <button className="btn small">Adotar</button>
            </div>
          </div>
          <div className="view-all">
            <button className="btn secondary">Ver Todos os Animais</button>
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section ref={helpRef} className="help">
        <div className="container">
          <h2>Como Você Pode Ajudar</h2>
          <div className="help-options">
            <div className="help-option">
              <div className="icon">🏠</div>
              <h3>Adoção Responsável</h3>
              <p>Dê um lar amoroso para um animal necessitado. Nossa equipe orienta todo o processo.</p>
              <button className="btn small">Saiba Mais</button>
            </div>
            <div className="help-option">
              <div className="icon">💰</div>
              <h3>Doações</h3>
              <p>Ajude-nos a manter nosso trabalho com contribuições financeiras ou suprimentos.</p>
              <button className="btn small">Doar Agora</button>
            </div>
            <div className="help-option">
              <div className="icon">🤝</div>
              <h3>Voluntariado</h3>
              <p>Dedique algumas horas por semana para cuidar, brincar e socializar com nossos animais.</p>
              <button className="btn small">Seja Voluntário</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <h2>Amor Peludo</h2>
              <p>Cuidando com ❤️ desde 2013</p>
            </div>
            <div className="footer-links">
              <h3>Links Úteis</h3>
              <ul>
                <li><a href="#">Animais para Adoção</a></li>
                <li><a href="#">Processo de Adoção</a></li>
                <li><a href="#">Eventos</a></li>
                <li><a href="#">Parceiros</a></li>
              </ul>
            </div>
            <div className="footer-contact">
              <h3>Contato</h3>
              <p>📞 (11) 1234-5678</p>
              <p>✉️ contato@amorpeludo.org.br</p>
              <p>📍 Rua dos Animais, 123 - São Paulo, SP</p>
            </div>
            <div className="footer-social">
              <h3>Siga-nos</h3>
              <div className="social-icons">
                <a href="#">📘</a>
                <a href="#">📷</a>
                <a href="#">🐦</a>
                <a href="#">📺</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Amor Peludo - Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;