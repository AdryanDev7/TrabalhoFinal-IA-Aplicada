import React from 'react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <div className="home-hero">
                <div className="glitch-wrapper">
                    <h1 className="glitch" data-text="🎮 GAME ZONE 🎮">
                        🎮 GAME ZONE 🎮
                    </h1>
                </div>
                <p className="home-subtitle">Bem-vindo ao universo dos jogos!</p>
            </div>

            <div className="home-content">
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🤖</div>
                        <h3>GameMaster AI</h3>
                        <p>Chatbot inteligente para ajudar com seus jogos favoritos</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h3>Catálogo Completo</h3>
                        <p>Explore uma vasta coleção de jogos incríveis</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Comunidade</h3>
                        <p>Conecte-se com outros gamers e compartilhe experiências</p>
                    </div>
                </div>

                <div className="stats-section">
                    <div className="stat-item">
                        <div className="stat-number">1000+</div>
                        <div className="stat-label">Jogos</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">5000+</div>
                        <div className="stat-label">Gamers</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">24/7</div>
                        <div className="stat-label">Suporte</div>
                    </div>
                </div>
            </div>

            <div className="home-cta">
                <p>Pronto para começar sua jornada?</p>
                <div className="pixel-art-decoration">✨</div>
            </div>
        </div>
    );
};

export default Home;

