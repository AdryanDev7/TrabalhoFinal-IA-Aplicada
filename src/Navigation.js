import React from 'react';
import './Navigation.css';

const Navigation = ({ currentPage, setCurrentPage }) => {
    return (
        <nav className="navigation">
            <div className="nav-container">
                <div className="nav-logo" onClick={() => setCurrentPage('home')}>
                    <span className="logo-icon">🎮</span>
                    <span className="logo-text">GAME ZONE</span>
                </div>
                <ul className="nav-menu">
                    <li>
                        <button 
                            className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
                            onClick={() => setCurrentPage('home')}
                        >
                            <span className="nav-icon">🏠</span>
                            Home
                        </button>
                    </li>
                    <li>
                        <button 
                            className={`nav-item ${currentPage === 'chatbot' ? 'active' : ''}`}
                            onClick={() => setCurrentPage('chatbot')}
                        >
                            <span className="nav-icon">🤖</span>
                            GameMaster AI
                        </button>
                    </li>
                    <li>
                        <button 
                            className={`nav-item ${currentPage === 'cadastro' ? 'active' : ''}`}
                            onClick={() => setCurrentPage('cadastro')}
                        >
                            <span className="nav-icon">👤</span>
                            Cadastro
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navigation;

